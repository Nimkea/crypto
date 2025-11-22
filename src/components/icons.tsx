import { cn } from "@/lib/utils";
import type { SVGProps } from "react";

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  ),
};

const iconRegistry: Record<string, (props: SVGProps<SVGSVGElement>) => JSX.Element> = {
  BTC: (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" fill="#F7931A" />
      <path d="M14.5 16.5H15.5V17.5H14.5V16.5ZM13.5 15.5H14.5V16.5H13.5V15.5ZM10.5 15.5H11.5V17.5H10.5V15.5ZM9.5 14.5H10.5V15.5H9.5V14.5ZM15.5 13.5V14.5H16.5V12.5H15.5V11.5H14.5V10.5H11.5V9.5H10.5V10.5H9.5V11.5H8.5V12.5H9.5V13.5H10.5V14.5H11.5V15.5H13.5V14.5H14.5V13.5H15.5ZM10.5 11.5H13.5V12.5H10.5V11.5ZM10.5 13.5H13.5V14.5H10.5V13.5ZM11.5 7.5H10.5V9.5H11.5V7.5ZM14.5 7.5H13.5V9.5H14.5V7.5Z" fill="white" />
    </svg>
  ),
  ETH: (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" fill="#627EEA" />
      <path d="M12 17.625L15.5 15.375L12 12.375L8.5 15.375L12 17.625Z" fill="white" fillOpacity="0.6" />
      <path d="M12 5.625L8.5 14.25L12 16.5L15.5 14.25L12 5.625Z" fill="white" />
    </svg>
  ),
  BNB: (props) => (
     <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" fill="#F3BA2F"/>
      <path d="M12 4.15476L15.5359 7.69066L12 11.2266L8.4641 7.69066L12 4.15476Z" fill="white"/>
      <path d="M16.9282 9.08289L14.7602 11.2508L12 14.0108L9.23999 11.2508L7.07202 9.08289L4.15479 12L7.69068 15.5359L12 19.8452L16.3093 15.5359L19.8452 12L16.9282 9.08289Z" fill="white"/>
      <path d="M8.46411 7.69067L7.69069 8.4641L10.4507 11.2241L11.2241 11.9975L12 12.7709L12.7759 11.9975L13.5493 11.2241L16.3093 8.4641L15.5359 7.69067L12 11.2266L8.46411 7.69067Z" fill="white"/>
    </svg>
  ),
  SOL: (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" fill="url(#paint0_linear_sol)"/>
      <path d="M7 14.65V9.35C7 8.93 7.43 8.67 7.79 8.89L10.94 10.64C11.33 10.88 11.33 11.42 10.94 11.66L7.79 13.41C7.43 13.63 7 13.37 7 12.95V11.15" stroke="white" strokeWidth="1.2"/>
      <path d="M17 9.35V14.65C17 15.07 16.57 15.33 16.21 15.11L13.06 13.36C12.67 13.12 12.67 12.58 13.06 12.34L16.21 10.59C16.57 10.37 17 10.63 17 11.05V12.85" stroke="white" strokeWidth="1.2"/>
      <defs>
        <linearGradient id="paint0_linear_sol" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#9945FF"/>
          <stop offset="1" stopColor="#14F195"/>
        </linearGradient>
      </defs>
    </svg>
  ),
  XRP: (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill="#23292F" />
        <path d="M8.28311 9.48853L6 7.20541L7.20541 6L10.3541 9.14865L9.48853 8.28311L12 10.7946L14.5115 8.28311L13.6459 9.14865L16.7946 6L18 7.20541L15.7169 9.48853L16.5824 10.3541L14.0709 12.8655L16.5824 15.377L15.7169 16.2426L18 18.5257L16.7946 19.7311L13.6459 16.5824L14.5115 17.448L12 14.9365L9.48853 17.448L10.3541 16.5824L7.20541 19.7311L6 18.5257L8.28311 16.2426L7.41757 15.377L9.92905 12.8655L7.41757 10.3541L8.28311 9.48853Z" fill="white"/>
    </svg>
  ),
  ADA: (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill="#0033AD"/>
        <path d="M12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6ZM12 16.8C9.34903 16.8 7.2 14.651 7.2 12C7.2 9.34903 9.34903 7.2 12 7.2C14.651 7.2 16.8 9.34903 16.8 12C16.8 14.651 14.651 16.8 12 16.8Z" fill="white"/>
        <path d="M12.9296 10.5599L14.4 11.2799V12.7199L12.9296 13.4399L11.0704 14.4599L9.6 13.7399V12.9299V11.0704L11.0704 9.53992L12.9296 10.5599Z" fill="white"/>
        <path d="M12 9.29999C11.706 9.29999 11.412 9.18399 11.196 8.96799L10.8 8.57199L11.532 7.83999L11.928 8.23599C12.144 8.45199 12.438 8.56799 12.732 8.56799C13.224 8.56799 13.62 8.17199 13.62 7.67999C13.62 7.18799 13.224 6.79199 12.732 6.79199H11.268C10.26 6.79199 9.45 7.60199 9.45 8.60999V9.41999H10.182V8.60999C10.182 8.01599 10.668 7.52399 11.268 7.52399H12.732C12.876 7.52399 12.99 7.59599 12.99 7.67999C12.99 7.76399 12.876 7.83599 12.732 7.83599C12.528 7.83599 12.3 7.91999 12.132 8.08799L10.8 9.41999V10.23H12L13.128 9.10199C13.38 8.85599 13.5 8.52599 13.5 8.17199C13.5 7.32599 12.816 6.64199 12 6.64199C11.184 6.64199 10.5 7.32599 10.5 8.17199V8.29199H9.768V8.17199C9.768 6.87599 10.764 5.87999 12 5.87999C13.236 5.87999 14.232 6.87599 14.232 8.17199C14.232 8.61599 14.076 9.01199 13.8 9.32999L12.384 10.746L12.6 10.962L12.9296 10.56V10.5599Z" fill="white"/>
    </svg>
  ),
  USDT: (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" fill="#50AF95"/>
      <path d="M12 16.5C14.4853 16.5 16.5 14.4853 16.5 12C16.5 9.51472 14.4853 7.5 12 7.5C9.51472 7.5 7.5 9.51472 7.5 12C7.5 14.4853 9.51472 16.5 12 16.5Z" stroke="white" strokeWidth="1.5"/>
      <path d="M10.5 11.25V14.25H13.5V11.25M13.5 11.25H15V9.75H9V11.25H10.5M10.5 11.25H13.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  DEFAULT: (props: SVGProps<SVGSVGElement>) => (
     <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill="hsl(var(--muted))"/>
        <path d="M12 12C13.6569 12 15 10.6569 15 9C15 7.34315 13.6569 6 12 6C10.3431 6 9 7.34315 9 9C9 10.6569 10.3431 12 12 12Z" fill="hsl(var(--muted-foreground))"/>
        <path d="M12 13C9.23858 13 7 15.2386 7 18H17C17 15.2386 14.7614 13 12 13Z" fill="hsl(var(--muted-foreground))"/>
    </svg>
  )
};

export const CryptoIcon = ({ symbol, ...props }: { symbol: string } & SVGProps<SVGSVGElement>) => {
  const IconComponent = iconRegistry[symbol] || iconRegistry['DEFAULT'];
  return <IconComponent {...props} />;
};
