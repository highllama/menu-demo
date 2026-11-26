import { useEffect } from "react";
import useStoreSlug from "./useStoreSlug";

const useAddPwaIcon = () => {
  const storeSlug = useStoreSlug();
  useEffect(() => {
    if (!storeSlug) return;
    const iconPNG = fetch(
      `${import.meta.env.VITE_CLOUDFRONT_PUBLIC}/${storeSlug}/pwa/icons/512x512`,
    );
    iconPNG.then((response) => {
      response.blob().then((blob) => {
        const url = URL.createObjectURL(blob);
        const link = document.createElement("link");
        link.rel = "apple-touch-icon";
        link.sizes = "512x512";
        link.href = url;
        document.head.appendChild(link);
      });
    });
  }, [storeSlug]);
};

export default useAddPwaIcon;
