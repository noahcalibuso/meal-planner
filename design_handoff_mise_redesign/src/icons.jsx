/* global React */
// UI icons — line style, currentColor

const Ic = ({ children, size = 18, strokeWidth = 1.7, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...rest}
  >
    {children}
  </svg>
);

const IconCalendar = (p) => <Ic {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></Ic>;
const IconBowl = (p) => <Ic {...p}><path d="M3 11h18a9 9 0 0 1-18 0Z"/><path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/><path d="M9 4l1 2M14 3l-1 3"/></Ic>;
const IconList = (p) => <Ic {...p}><path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></Ic>;
const IconSettings = (p) => <Ic {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></Ic>;
const IconPlus = (p) => <Ic {...p}><path d="M12 5v14M5 12h14"/></Ic>;
const IconSearch = (p) => <Ic {...p}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></Ic>;
const IconClose = (p) => <Ic {...p}><path d="M18 6 6 18M6 6l12 12"/></Ic>;
const IconTrash = (p) => <Ic {...p}><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6 18 20a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></Ic>;
const IconEdit = (p) => <Ic {...p}><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/></Ic>;
const IconChevronLeft = (p) => <Ic {...p}><path d="m15 18-6-6 6-6"/></Ic>;
const IconChevronRight = (p) => <Ic {...p}><path d="m9 18 6-6-6-6"/></Ic>;
const IconPrinter = (p) => <Ic {...p}><path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/></Ic>;
const IconClock = (p) => <Ic {...p}><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></Ic>;
const IconImage = (p) => <Ic {...p}><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/></Ic>;
const IconCheck = (p) => <Ic {...p}><path d="M20 6 9 17l-5-5"/></Ic>;
const IconToday = (p) => <Ic {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></Ic>;
const IconSparkle = (p) => <Ic {...p}><path d="M12 3 14 9l6 2-6 2-2 6-2-6-6-2 6-2z"/></Ic>;
const IconCart = (p) => <Ic {...p}><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M3 4h2l2.6 12.4a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 7H6"/></Ic>;
const IconFire = (p) => <Ic {...p}><path d="M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-3 2-6 1 1 2 2 3 1z"/></Ic>;
const IconLeaf = (p) => <Ic {...p}><path d="M11 20A7 7 0 0 1 4 13c0-6 7-9 14-9 0 7-2 14-7 16Z"/><path d="M4 21c2-4 4-7 7-9"/></Ic>;
const IconWheat = (p) => <Ic {...p}><path d="M12 22V8"/><path d="M12 8c-2-2-2-4 0-6 2 2 2 4 0 6Z"/><path d="M12 12c-3-1-4-3-3-5 3 0 4 2 3 5Z"/><path d="M12 12c3-1 4-3 3-5-3 0-4 2-3 5Z"/><path d="M12 17c-3-1-4-3-3-5 3 0 4 2 3 5Z"/><path d="M12 17c3-1 4-3 3-5-3 0-4 2-3 5Z"/></Ic>;
const IconMilk = (p) => <Ic {...p}><path d="M8 2h8v4l2 4v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V10l2-4z"/><path d="M6 10h12"/></Ic>;
const IconShrimp = (p) => <Ic {...p}><path d="M5 13a7 7 0 1 1 14 0v3a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z"/><path d="M9 9V6M15 9V6"/></Ic>;
const IconBox = (p) => <Ic {...p}><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/></Ic>;
const IconSnowflake = (p) => <Ic {...p}><path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19"/></Ic>;
const IconDrop = (p) => <Ic {...p}><path d="M12 3s7 7 7 12a7 7 0 1 1-14 0c0-5 7-12 7-12Z"/></Ic>;
const IconChef = (p) => <Ic {...p}><path d="M6 14h12v6a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1z"/><path d="M8 14a4 4 0 0 1-2-7.5A5 5 0 0 1 16 5a4 4 0 0 1 2 9"/></Ic>;
const IconGrip = (p) => <Ic {...p}><circle cx="9" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="18" r="1"/></Ic>;
const IconCopy = (p) => <Ic {...p}><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></Ic>;
const IconArrowRight = (p) => <Ic {...p}><path d="M5 12h14M13 5l7 7-7 7"/></Ic>;
const IconStar = (p) => <Ic {...p}><path d="m12 2 3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/></Ic>;
const IconMore = (p) => <Ic {...p}><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></Ic>;
const IconUpload = (p) => <Ic {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5M12 3v12"/></Ic>;
const IconEgg = (p) => <Ic {...p}><path d="M12 22c-4 0-7-3-7-8 0-6 4-12 7-12s7 6 7 12c0 5-3 8-7 8z"/></Ic>;
const IconCarrot = (p) => <Ic {...p}><path d="M3 21l8-8 5 5z"/><path d="M14 5l3 3M17 8l3 3M14 5c0-2 2-3 3-3s3 1 3 3-1 3-3 3"/></Ic>;
const IconFish = (p) => <Ic {...p}><path d="M2 12c4-6 9-6 13-2l4-4v12l-4-4c-4 4-9 4-13-2z"/><circle cx="14" cy="11" r="0.7" fill="currentColor"/></Ic>;

Object.assign(window, {
  Ic,
  IconCalendar, IconBowl, IconList, IconSettings, IconPlus, IconSearch,
  IconClose, IconTrash, IconEdit, IconChevronLeft, IconChevronRight,
  IconPrinter, IconClock, IconImage, IconCheck, IconToday, IconSparkle,
  IconCart, IconFire, IconLeaf, IconWheat, IconMilk, IconShrimp, IconBox,
  IconSnowflake, IconDrop, IconChef, IconGrip, IconCopy, IconArrowRight,
  IconStar, IconMore, IconUpload, IconEgg, IconCarrot, IconFish,
});
