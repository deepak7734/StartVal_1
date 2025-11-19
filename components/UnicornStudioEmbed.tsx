"use client";

import Script from "next/script";
import { HTMLAttributes } from "react";

type UnicornStudioEmbedProps = {
  height?: number | string;
} & HTMLAttributes<HTMLDivElement>;

export default function UnicornStudioEmbed({
  height = 600,
  className,
  style,
  ...rest
}: UnicornStudioEmbedProps) {
  return (
    <div
      className={className}
      style={{
        width: "100%",
        ...style,
      }}
      {...rest}
    >
      <div
        data-us-project="lmeUO3rZiDmOfEhfAHXg"
        data-us-production="true"
        style={{
          width: "100%",
          height: typeof height === "number" ? `${height}px` : height,
        }}
      />
      <Script id="unicorn-studio" strategy="afterInteractive">
        {`!function(){if(!window.UnicornStudio){window.UnicornStudio={isInitialized:!1};var i=document.createElement("script");i.src="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.34/dist/unicornStudio.umd.js",i.onload=function(){window.UnicornStudio.isInitialized||(UnicornStudio.init(),window.UnicornStudio.isInitialized=!0)},(document.head||document.body).appendChild(i)}}();`}
      </Script>
    </div>
  );
}

