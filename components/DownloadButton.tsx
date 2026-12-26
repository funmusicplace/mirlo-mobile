import { StyleProp, ViewStyle } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import Button from "@/components/Button";
import { useAuthContext } from "@/state/AuthContext";

type DownloadButtonProps = {
  trackGroup: AlbumProps;
  onlyIcon?: boolean;
  style?: StyleProp<ViewStyle>;
};

// Opens the download dialog for a release the user owns
export default function DownloadButton({
  trackGroup,
  onlyIcon,
  style,
}: DownloadButtonProps) {
  const router = useRouter();
  const { t } = useTranslation("translation");
  const { user } = useAuthContext();
  // Releases with only some tracks bought have no download
  const owned = user?.userTrackGroupPurchases?.some(
    (purchase) => purchase.trackGroupId === trackGroup.id,
  );

  // The web keeps a pre-order's files back until it ships
  if (trackGroup.isPreorder || !owned) return null;

  return (
    <Button
      variant="outlined"
      rounded
      onlyIcon={onlyIcon}
      title={t("trackGroupCard.download")}
      startIcon={<Ionicons name="download-outline" />}
      onPress={() =>
        router.push({
          pathname: "/downloadModal",
          params: {
            trackGroupId: trackGroup.id,
            trackGroupTitle: trackGroup.title,
            artist: trackGroup.artist.name,
          },
        })
      }
      style={style}
    />
  );
}
