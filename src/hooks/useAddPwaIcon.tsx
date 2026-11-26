import { useEffect } from "react";
import useStoreSlug from "./useStoreSlug";

const useAddPwaIcon = () => {
  const storeSlug = useStoreSlug();

  function readBlob(b) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();

      reader.onloadend = function () {
        resolve(reader.result);
      };

      // TODO: hook up reject to reader.onerror somehow and try it

      reader.readAsDataURL(b);
    });
  }

  useEffect(() => {
    if (!storeSlug) return;
    const iconPNG = fetch(
      `${import.meta.env.VITE_CLOUDFRONT_PUBLIC}/${storeSlug}/pwa/icons/512x512`,
    );
    iconPNG.then((response) => {
      response.blob().then(async (blob) => {
        // const base64 = window.btoa(blob);
        // const content = `data:image/jpeg;base64,${base64}`;
        const content = await readBlob(blob);
        const link = document.createElement("link");
        link.rel = "apple-touch-icon";
        link.sizes = "512x512";
        link.href = content as string;
        document.head.appendChild(link);
      });
    });
  }, [storeSlug]);
};

export default useAddPwaIcon;
