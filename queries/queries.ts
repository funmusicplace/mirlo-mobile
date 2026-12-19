import {
  keepPreviousData,
  QueryFunction,
  queryOptions,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { useId } from "react";
import * as api from "./fetch/fetchWrapper";
import { MirloFetchError } from "./fetch/MirloFetchError";
import { getAccessToken, refreshAccessToken } from "./fetch/session";

const fetchTrackGroups: QueryFunction<
  { results: AlbumProps[] },
  [
    "fetchTrackGroups",
    {
      skip?: number;
      take?: number;
      orderBy?: "random";
      tag?: string;
      distinctArtists?: boolean;
    },
    ...any,
  ]
> = ({
  queryKey: [_, { skip, take, orderBy, tag, distinctArtists }],
  signal,
  pageParam = 0,
}) => {
  const params = new URLSearchParams();
  if (skip || pageParam) params.append("skip", String(pageParam || skip));
  if (take) params.append("take", String(take));
  if (orderBy) params.append("orderBy", orderBy);
  if (tag) params.append("tag", tag);
  params.append("distinctArtists", String(distinctArtists ?? false));
  return api.get(`/v1/trackGroups?${params}`, { signal });
};

export function queryTrackGroups(opts: {
  skip?: number;
  take?: number;
  orderBy?: "random";
  tag?: string;
  distinctArtists: boolean;
}) {
  return queryOptions({
    queryKey: ["fetchTrackGroups", opts],
    queryFn: fetchTrackGroups,
    placeholderData: keepPreviousData,
  });
}

const fetchUserPurchases: QueryFunction<
  { results: UserTransaction[] },
  ["fetchUserPurchases", { userId: number | undefined }, ...any]
> = ({ queryKey: [_, { userId }], signal }) => {
  return api.get(`/v1/users/${userId}/purchases`, {});
};

export function queryUserPurchases(userId: number | undefined) {
  return queryOptions({
    queryKey: ["fetchUserPurchases", { userId }],
    queryFn: fetchUserPurchases,
    enabled: !!userId,
  });
}

type SubsonicAlbum = {
  id: string;
  name: string;
  artist: string;
  artistId: string;
  coverArtUrl?: string;
  isPreorder?: boolean;
};

type SubsonicResponse = {
  "subsonic-response": {
    status: string;
    error?: { code: number; message: string };
    albumList2?: { album: SubsonicAlbum[] };
  };
};

// The most the server returns per request
const PAGE_SIZE = 500;

const fetchUserCollection: QueryFunction<
  AlbumProps[],
  ["fetchUserCollection", { userId: number | undefined }, ...any]
> = async () => {
  let apiKey = (await getAccessToken()) ?? "";
  let retried = false;
  const albums: SubsonicAlbum[] = [];
  for (let more = true; more; ) {
    const { "subsonic-response": res } = await api.post<null, SubsonicResponse>(
      "/subsonic/rest/getAlbumList2",
      null,
      {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          apiKey,
          f: "json",
          type: "newest",
          size: String(PAGE_SIZE),
          offset: String(albums.length),
        }).toString(),
      },
    );
    // Code 44 is a token that expired or was revoked
    if (res.error?.code === 44 && !retried) {
      retried = true;
      apiKey = await refreshAccessToken(apiKey);
    } else if (res.status !== "ok") {
      throw new Error(res.error?.message);
    } else {
      const page = res.albumList2?.album ?? [];
      albums.push(...page);
      more = page.length === PAGE_SIZE;
    }
  }
  return albums.map(
    ({ id, name, artist, artistId, coverArtUrl, isPreorder }) =>
      ({
        id: Number(id.slice(3)),
        title: name,
        artist: { name: artist },
        artistId,
        urlSlug: id,
        isPreorder,
        cover: coverArtUrl && { sizes: { 600: coverArtUrl } },
      }) as unknown as AlbumProps,
  );
};

export function queryUserCollection(userId: number | undefined) {
  return queryOptions({
    queryKey: ["fetchUserCollection", { userId }],
    queryFn: fetchUserCollection,
    enabled: !!userId,
  });
}

const fetchAlbum: QueryFunction<
  { result: AlbumProps },
  [
    "fetchAlbum",
    {
      slug: string | string[];
      id: string | string[];
      apiRoot?: string;
    },
  ]
> = async ({ queryKey: [_, { slug, id, apiRoot }], signal }) => {
  let safeSlug = Array.isArray(slug) ? slug[0] : slug;
  let safeId = Array.isArray(id) ? id[0] : id;
  // Collection ids, the API reads a number with an empty artistId as an id
  const subsonic = `${safeId}/${safeSlug}`.match(/^ar-\d+\/al-(\d+)$/);
  if (subsonic) [safeSlug, safeId] = [subsonic[1], ""];
  const { result } = await api.get<{ result: AlbumProps }>(
    `/v1/trackGroups/${safeSlug}/?artistId=${safeId}`,
    { signal, apiRoot },
  );
  return { result: apiRoot ? { ...result, apiRoot } : result };
};

export function queryAlbum(opts: {
  slug: string | string[];
  id: string | string[];
  apiRoot?: string;
}) {
  return queryOptions({
    queryKey: ["fetchAlbum", opts],
    queryFn: fetchAlbum,
    enabled: !!opts.slug && !!opts.id,
  });
}

const fetchArtist: QueryFunction<
  Artist,
  ["fetchArtist", { artistSlug: string; apiRoot?: string }]
> = async ({ queryKey: [_, { artistSlug, apiRoot }], signal }) => {
  const { result } = await api.get<{ result: Artist }>(
    `/v1/artists/${artistSlug}`,
    { signal, apiRoot },
  );
  return result;
};

export function queryArtist(opts: { artistSlug: string; apiRoot?: string }) {
  return queryOptions({
    queryKey: [
      "fetchArtist",
      {
        artistSlug: opts.artistSlug,
        apiRoot: opts.apiRoot,
      },
    ],
    queryFn: fetchArtist,
    enabled: !!opts.artistSlug,
  });
}

const fetchRecommendedTrackGroups: QueryFunction<
  { results: AlbumProps[] },
  [
    "fetchRecommendedTrackGroups",
    { trackGroupId: number | undefined; apiRoot?: string },
  ]
> = ({ queryKey: [_, { trackGroupId, apiRoot }], signal }) => {
  return api.get(`/v1/trackGroups/${trackGroupId}/recommendedTrackGroups`, {
    signal,
    apiRoot,
  });
};

// The releases an artist picked for a release, the web's "{{artistName}} recommends"
export function queryRecommendedTrackGroups(opts: {
  trackGroupId: number | undefined;
  apiRoot?: string;
}) {
  return queryOptions({
    queryKey: ["fetchRecommendedTrackGroups", opts],
    queryFn: fetchRecommendedTrackGroups,
    enabled: !!opts.trackGroupId,
  });
}

const fetchLabelTrackGroups: QueryFunction<
  { results: AlbumProps[] },
  ["fetchLabelTrackGroups", { labelSlug: string; apiRoot?: string }]
> = ({ queryKey: [_, { labelSlug, apiRoot }], signal }) => {
  return api.get(`/v1/labels/${labelSlug}/trackGroups`, { signal, apiRoot });
};

export function queryLabelTrackGroups(opts: {
  labelSlug: string;
  apiRoot?: string;
}) {
  return queryOptions({
    queryKey: ["fetchLabelTrackGroups", opts],
    queryFn: fetchLabelTrackGroups,
    enabled: !!opts.labelSlug,
  });
}

const fetchTags: QueryFunction<
  { results: Tag[]; total?: number },
  [
    "fetchTags",
    {
      skip?: number;
      take?: number;
      orderBy?: "asc" | "count";
    },
    ...any,
  ]
> = ({ queryKey: [_, { skip, take, orderBy }], signal }) => {
  const params = new URLSearchParams();
  if (skip) params.append("skip", String(skip));
  if (take) params.append("take", String(take));
  if (orderBy) params.append("orderBy", orderBy);

  return api.get(`/v1/tags?${params}`, { signal });
};

export function queryTags(opts: {
  skip?: number;
  take?: number;
  orderBy?: "asc" | "count";
}) {
  return queryOptions({
    queryKey: ["fetchTags", opts, "tags"],
    queryFn: fetchTags,
  });
}

const fetchWishlist: QueryFunction<
  {
    results: {
      userId: number;
      trackGroupId: number;
      trackGroup: AlbumProps;
      createdAt: Date;
    }[];
  },
  ["fetchWishlist", { userId: number | undefined }, ...any]
> = ({ queryKey: [_, { userId }], signal }) => {
  return api.get(`/v1/users/${userId}/wishlist`, {});
};

export function queryWishlist(userId: number | undefined) {
  return queryOptions({
    queryKey: ["fetchWishlist", { userId }],
    queryFn: fetchWishlist,
    enabled: !!userId,
  });
}

export function useEmailPurchaseLinkMutation() {
  const client = useQueryClient();
  // Per screen, so a request that hangs can't block the next visit
  const mutationKey = ["emailPurchaseLink", useId()];
  const mutation = useMutation({
    mutationKey,
    // A bare + in a query string reads as a space
    mutationFn: ({
      trackGroupId,
      email,
    }: {
      trackGroupId: number;
      email: string;
    }) =>
      api.post(
        `/v1/trackGroups/${trackGroupId}/emailPurchaseLink?email=${encodeURIComponent(email)}`,
        {},
      ),
    onError: (err) => console.error("issue emailing purchase info", err),
  });
  // isPending lags a tick, the cache already counts the request
  const mutate: typeof mutation.mutate = (variables, options) => {
    if (client.isMutating({ mutationKey }) === 0) {
      mutation.mutate(variables, options);
    }
  };
  return { ...mutation, mutate };
}
