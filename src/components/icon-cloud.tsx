"use client";

import {
  Cloud,
  ICloud,
  SimpleIcon,
  fetchSimpleIcons,
  renderSimpleIcon,
} from "react-icon-cloud";
import { useEffect, useMemo, useState } from "react";

export const getCloudProps = (isMobile: boolean): Omit<ICloud, "children"> => ({
  containerProps: {
    style: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      width: "100%",
    },
  },
  options: {
    reverse: true,
    depth: 1,
    wheelZoom: false,
    imageScale: isMobile ? 1.5 : 2,
    activeCursor: "default",
    tooltip: "native",
    initial: [0.1, -0.1],
    clickToFront: 500,
    tooltipDelay: 0,
    outlineColour: "#0000",
    maxSpeed: isMobile ? 0.02 : 0.04,
    minSpeed: isMobile ? 0.01 : 0.02,
  },
});

export const renderCustomIcon = (icon: SimpleIcon) => {
  const bgHex = "#080510";
  const fallbackHex = "#6e6e73";
  const minContrastRatio = 2;

  return renderSimpleIcon({
    icon,
    bgHex,
    fallbackHex,
    minContrastRatio,
    size: 42,
    aProps: {
      href: undefined,
      target: undefined,
      rel: undefined,
      onClick: (e: any) => e.preventDefault(),
    },
  });
};

export type DynamicCloudProps = {
  iconSlugs: string[];
};

type IconData = Awaited<ReturnType<typeof fetchSimpleIcons>>;

export default function IconCloud({ iconSlugs }: DynamicCloudProps) {
  const [data, setData] = useState<IconData | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const isMobileDevice = window.innerWidth < 768 || 
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      setIsMobile(isMobileDevice);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    
    fetchSimpleIcons({ slugs: iconSlugs }).then(setData);
    
    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, [iconSlugs]);

  const renderedIcons = useMemo(() => {
    if (!data) return null;

    return Object.values(data.simpleIcons).map((icon) =>
      renderCustomIcon(icon)
    );
  }, [data]);

  return (
    // @ts-ignore
    <Cloud {...getCloudProps(isMobile)}>
      <>{renderedIcons}</>
    </Cloud>
  );
}
