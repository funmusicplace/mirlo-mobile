import { queryAlbum, queryUserCollection } from "@/queries/queries";

const mockPost = jest.fn();
const mockGet = jest.fn();
const mockRefresh = jest.fn();
jest.mock("@/queries/fetch/fetchWrapper", () => ({
  post: (...args: unknown[]) => mockPost(...args),
  get: (...args: unknown[]) => mockGet(...args),
}));
jest.mock("@/queries/fetch/session", () => ({
  getAccessToken: async () => "old",
  refreshAccessToken: (...args: unknown[]) => mockRefresh(...args),
}));

// The query functions read only the key from what React Query hands them
const run = (options: { queryFn?: unknown }) =>
  (options.queryFn as (context: unknown) => Promise<AlbumProps[]>)(options);
const reply = (body: object) => ({ "subsonic-response": body });
const expired = reply({ status: "failed", error: { code: 44, message: "No" } });
// Albums from..from+length, the first without a cover
const page = (from: number, length: number) =>
  reply({
    status: "ok",
    albumList2: {
      album: Array.from({ length }, (_, i) => ({
        id: `al-${from + i}`,
        name: "A",
        artist: "B",
        artistId: "ar-3",
        coverArtUrl: i ? `https://cdn.test/${from + i}` : undefined,
        isPreorder: true,
      })),
    },
  });

beforeEach(() => {
  jest.resetAllMocks();
  mockRefresh.mockResolvedValue("new");
});

test("the collection refreshes an expired token once and reads every page", async () => {
  mockPost
    .mockResolvedValueOnce(expired)
    .mockResolvedValueOnce(page(0, 500))
    .mockResolvedValueOnce(page(500, 1));

  const cards = await run(queryUserCollection(1));

  const [path, , init] = mockPost.mock.calls[2];
  expect([path, init.headers]).toEqual([
    "/subsonic/rest/getAlbumList2",
    { "Content-Type": "application/x-www-form-urlencoded" },
  ]);
  expect(Object.fromEntries(new URLSearchParams(init.body))).toEqual({
    apiKey: "new",
    f: "json",
    type: "newest",
    size: "500",
    offset: "500",
  });
  expect(mockRefresh).toHaveBeenCalledWith("old");
  expect(cards).toHaveLength(501);
  expect(cards[0].cover).toBeUndefined();
  expect(cards[1]).toEqual({
    id: 1,
    title: "A",
    artist: { name: "B" },
    artistId: "ar-3",
    urlSlug: "al-1",
    isPreorder: true,
    cover: { sizes: { 600: "https://cdn.test/1" } },
  });
});

test("a token rejected after a refresh fails the collection", async () => {
  mockPost.mockResolvedValue(expired);

  await expect(run(queryUserCollection(1))).rejects.toThrow("No");
  expect(mockPost).toHaveBeenCalledTimes(2);
});

test.each([
  ["ar-3", "al-5", "/v1/trackGroups/5/?artistId="],
  ["3", "some-album", "/v1/trackGroups/some-album/?artistId=3"],
  // A real slug that looks like a collection id
  ["3", "al-12", "/v1/trackGroups/al-12/?artistId=3"],
])("the album route %s/%s requests %s", async (id, slug, path) => {
  mockGet.mockResolvedValue({ result: {} });

  await run(queryAlbum({ id, slug }));

  expect(mockGet.mock.calls[0][0]).toBe(path);
});
