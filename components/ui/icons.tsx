/**
 * The site's icons. Drawn by Phosphor; named here for what they mean in this
 * UI, so call sites never import the library directly:
 *   import { Search, Bookmark } from "@/components/ui/icons";
 *
 * Each icon takes `size`, `className`, and one of:
 *   - nothing: the outline form.
 *   - `filled`: the solid form, for a state that is on (saved, starred).
 *   - `swap`: outline at rest, solid in the accent colour while the control
 *     around it is hovered or selected. The switch is CSS only (see
 *     `.icon-swap` in app/globals.css), so it works in server components.
 */
import type { ComponentType, CSSProperties } from "react";
import type { Icon as PhosphorIcon } from "@phosphor-icons/react";

import { ArrowCounterClockwiseIcon as PArrowCounterClockwise } from "@phosphor-icons/react/dist/ssr/ArrowCounterClockwise";
import { ArrowLeftIcon as PArrowLeft } from "@phosphor-icons/react/dist/ssr/ArrowLeft";
import { ArrowRightIcon as PArrowRight } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { ArrowUpRightIcon as PArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { ArrowsOutSimpleIcon as PArrowsOutSimple } from "@phosphor-icons/react/dist/ssr/ArrowsOutSimple";
import { AtomIcon as PAtom } from "@phosphor-icons/react/dist/ssr/Atom";
import { BookOpenIcon as PBookOpen } from "@phosphor-icons/react/dist/ssr/BookOpen";
import { BookOpenTextIcon as PBookOpenText } from "@phosphor-icons/react/dist/ssr/BookOpenText";
import { BookmarkSimpleIcon as PBookmarkSimple } from "@phosphor-icons/react/dist/ssr/BookmarkSimple";
import { CalculatorIcon as PCalculator } from "@phosphor-icons/react/dist/ssr/Calculator";
import { CalendarDotsIcon as PCalendarDots } from "@phosphor-icons/react/dist/ssr/CalendarDots";
import { CaretDownIcon as PCaretDown } from "@phosphor-icons/react/dist/ssr/CaretDown";
import { CaretRightIcon as PCaretRight } from "@phosphor-icons/react/dist/ssr/CaretRight";
import { ChartLineIcon as PChartLine } from "@phosphor-icons/react/dist/ssr/ChartLine";
import { ChatCircleDotsIcon as PChatCircleDots } from "@phosphor-icons/react/dist/ssr/ChatCircleDots";
import { CheckIcon as PCheck } from "@phosphor-icons/react/dist/ssr/Check";
import { CheckCircleIcon as PCheckCircle } from "@phosphor-icons/react/dist/ssr/CheckCircle";
import { CircleIcon as PCircle } from "@phosphor-icons/react/dist/ssr/Circle";
import { CircleHalfIcon as PCircleHalf } from "@phosphor-icons/react/dist/ssr/CircleHalf";
import { ClockIcon as PClock } from "@phosphor-icons/react/dist/ssr/Clock";
import { CopyIcon as PCopy } from "@phosphor-icons/react/dist/ssr/Copy";
import { CreditCardIcon as PCreditCard } from "@phosphor-icons/react/dist/ssr/CreditCard";
import { DotsThreeIcon as PDotsThree } from "@phosphor-icons/react/dist/ssr/DotsThree";
import { EnvelopeIcon as PEnvelope } from "@phosphor-icons/react/dist/ssr/Envelope";
import { ExportIcon as PExport } from "@phosphor-icons/react/dist/ssr/Export";
import { EyeIcon as PEye } from "@phosphor-icons/react/dist/ssr/Eye";
import { EyeSlashIcon as PEyeSlash } from "@phosphor-icons/react/dist/ssr/EyeSlash";
import { FileTextIcon as PFileText } from "@phosphor-icons/react/dist/ssr/FileText";
import { FlaskIcon as PFlask } from "@phosphor-icons/react/dist/ssr/Flask";
import { FlameIcon as PFlame } from "@phosphor-icons/react/dist/ssr/Flame";
import { GameControllerIcon as PGameController } from "@phosphor-icons/react/dist/ssr/GameController";
import { GaugeIcon as PGauge } from "@phosphor-icons/react/dist/ssr/Gauge";
import { GearSixIcon as PGearSix } from "@phosphor-icons/react/dist/ssr/GearSix";
import { GitBranchIcon as PGitBranch } from "@phosphor-icons/react/dist/ssr/GitBranch";
import { GlobeIcon as PGlobe } from "@phosphor-icons/react/dist/ssr/Globe";
import { GraduationCapIcon as PGraduationCap } from "@phosphor-icons/react/dist/ssr/GraduationCap";
import { HeartIcon as PHeart } from "@phosphor-icons/react/dist/ssr/Heart";
import { InfoIcon as PInfo } from "@phosphor-icons/react/dist/ssr/Info";
import { KeyIcon as PKey } from "@phosphor-icons/react/dist/ssr/Key";
import { LightbulbIcon as PLightbulb } from "@phosphor-icons/react/dist/ssr/Lightbulb";
import { LinkIcon as PLink } from "@phosphor-icons/react/dist/ssr/Link";
import { ListChecksIcon as PListChecks } from "@phosphor-icons/react/dist/ssr/ListChecks";
import { ListIcon as PList } from "@phosphor-icons/react/dist/ssr/List";
import { LockIcon as PLock } from "@phosphor-icons/react/dist/ssr/Lock";
import { MagnifyingGlassIcon as PMagnifyingGlass } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";
import { MoonIcon as PMoon } from "@phosphor-icons/react/dist/ssr/Moon";
import { MountainsIcon as PMountains } from "@phosphor-icons/react/dist/ssr/Mountains";
import { NewspaperIcon as PNewspaper } from "@phosphor-icons/react/dist/ssr/Newspaper";
import { NotePencilIcon as PNotePencil } from "@phosphor-icons/react/dist/ssr/NotePencil";
import { PaperPlaneRightIcon as PPaperPlaneRight } from "@phosphor-icons/react/dist/ssr/PaperPlaneRight";
import { PaperclipIcon as PPaperclip } from "@phosphor-icons/react/dist/ssr/Paperclip";
import { PauseIcon as PPause } from "@phosphor-icons/react/dist/ssr/Pause";
import { PencilSimpleIcon as PPencilSimple } from "@phosphor-icons/react/dist/ssr/PencilSimple";
import { PlayIcon as PPlay } from "@phosphor-icons/react/dist/ssr/Play";
import { PlusIcon as PPlus } from "@phosphor-icons/react/dist/ssr/Plus";
import { ReceiptIcon as PReceipt } from "@phosphor-icons/react/dist/ssr/Receipt";
import { RepeatIcon as PRepeat } from "@phosphor-icons/react/dist/ssr/Repeat";
import { ScalesIcon as PScales } from "@phosphor-icons/react/dist/ssr/Scales";
import { SidebarIcon as PSidebar } from "@phosphor-icons/react/dist/ssr/Sidebar";
import { SidebarSimpleIcon as PSidebarSimple } from "@phosphor-icons/react/dist/ssr/SidebarSimple";
import { SigmaIcon as PSigma } from "@phosphor-icons/react/dist/ssr/Sigma";
import { SignInIcon as PSignIn } from "@phosphor-icons/react/dist/ssr/SignIn";
import { SignOutIcon as PSignOut } from "@phosphor-icons/react/dist/ssr/SignOut";
import { SlidersHorizontalIcon as PSlidersHorizontal } from "@phosphor-icons/react/dist/ssr/SlidersHorizontal";
import { SparkleIcon as PSparkle } from "@phosphor-icons/react/dist/ssr/Sparkle";
import { SquaresFourIcon as PSquaresFour } from "@phosphor-icons/react/dist/ssr/SquaresFour";
import { StackIcon as PStack } from "@phosphor-icons/react/dist/ssr/Stack";
import { CubeIcon as PCube } from "@phosphor-icons/react/dist/ssr/Cube";
import { StarIcon as PStar } from "@phosphor-icons/react/dist/ssr/Star";
import { TargetIcon as PTarget } from "@phosphor-icons/react/dist/ssr/Target";
import { SunIcon as PSun } from "@phosphor-icons/react/dist/ssr/Sun";
import { TranslateIcon as PTranslate } from "@phosphor-icons/react/dist/ssr/Translate";
import { TrashIcon as PTrash } from "@phosphor-icons/react/dist/ssr/Trash";
import { UserIcon as PUser } from "@phosphor-icons/react/dist/ssr/User";
import { WarningIcon as PWarning } from "@phosphor-icons/react/dist/ssr/Warning";
import { XIcon as PX } from "@phosphor-icons/react/dist/ssr/X";
import { CookieIcon as PCookie } from "@phosphor-icons/react/dist/ssr/Cookie";
import { DatabaseIcon as PDatabase } from "@phosphor-icons/react/dist/ssr/Database";
import { ProhibitIcon as PProhibit } from "@phosphor-icons/react/dist/ssr/Prohibit";
import { PlugsIcon as PPlugs } from "@phosphor-icons/react/dist/ssr/Plugs";
import { RobotIcon as PRobot } from "@phosphor-icons/react/dist/ssr/Robot";
import { ShieldCheckIcon as PShieldCheck } from "@phosphor-icons/react/dist/ssr/ShieldCheck";
import { TerminalIcon as PTerminal } from "@phosphor-icons/react/dist/ssr/Terminal";
import { UserMinusIcon as PUserMinus } from "@phosphor-icons/react/dist/ssr/UserMinus";
import { BooksIcon as PBooks } from "@phosphor-icons/react/dist/ssr/Books";
import { BrainIcon as PBrain } from "@phosphor-icons/react/dist/ssr/Brain";
import { LightningIcon as PLightning } from "@phosphor-icons/react/dist/ssr/Lightning";
import { MicroscopeIcon as PMicroscope } from "@phosphor-icons/react/dist/ssr/Microscope";
import { RulerIcon as PRuler } from "@phosphor-icons/react/dist/ssr/Ruler";

export interface IconProps {
  size?: number | string;
  className?: string;
  style?: CSSProperties;
  /** Solid form. */
  filled?: boolean;
  /** Outline at rest, solid accent on hover or when the control is selected. */
  swap?: boolean;
  "aria-hidden"?: boolean | "true" | "false";
  "aria-label"?: string;
}

export type AppIcon = ComponentType<IconProps>;

function make(Glyph: PhosphorIcon, name: string): AppIcon {
  function Icon({ size = 16, className, style, filled, swap, ...aria }: IconProps) {
    if (!swap) {
      return (
        <Glyph
          size={size}
          weight={filled ? "fill" : "regular"}
          className={className}
          style={style}
          {...aria}
        />
      );
    }
    return (
      <span
        className={className ? `icon-swap ${className}` : "icon-swap"}
        style={{ width: size, height: size, ...style }}
        {...aria}
      >
        <Glyph size={size} weight="regular" className="icon-swap-line" aria-hidden="true" />
        <Glyph size={size} weight="fill" className="icon-swap-fill" aria-hidden="true" />
      </span>
    );
  }
  Icon.displayName = name;
  return Icon;
}

export const AlertTriangle = /*#__PURE__*/ make(PWarning, "AlertTriangle");
export const ArrowLeft = /*#__PURE__*/ make(PArrowLeft, "ArrowLeft");
export const ArrowRight = /*#__PURE__*/ make(PArrowRight, "ArrowRight");
export const ArrowUpRight = /*#__PURE__*/ make(PArrowUpRight, "ArrowUpRight");
export const Atom = /*#__PURE__*/ make(PAtom, "Atom");
export const BookOpen = /*#__PURE__*/ make(PBookOpen, "BookOpen");
export const BookOpenText = /*#__PURE__*/ make(PBookOpenText, "BookOpenText");
export const Bookmark = /*#__PURE__*/ make(PBookmarkSimple, "Bookmark");
export const CalendarDays = /*#__PURE__*/ make(PCalendarDots, "CalendarDays");
export const ChartSpline = /*#__PURE__*/ make(PChartLine, "ChartSpline");
export const Check = /*#__PURE__*/ make(PCheck, "Check");
export const Circle = /*#__PURE__*/ make(PCircle, "Circle");
export const CircleHalf = /*#__PURE__*/ make(PCircleHalf, "CircleHalf");
export const CheckCircle2 = /*#__PURE__*/ make(PCheckCircle, "CheckCircle2");
export const ChevronDown = /*#__PURE__*/ make(PCaretDown, "ChevronDown");
export const ChevronRight = /*#__PURE__*/ make(PCaretRight, "ChevronRight");
export const Clock = /*#__PURE__*/ make(PClock, "Clock");
export const Copy = /*#__PURE__*/ make(PCopy, "Copy");
export const CreditCard = /*#__PURE__*/ make(PCreditCard, "CreditCard");
export const Ellipsis = /*#__PURE__*/ make(PDotsThree, "Ellipsis");
export const Eye = /*#__PURE__*/ make(PEye, "Eye");
export const EyeOff = /*#__PURE__*/ make(PEyeSlash, "EyeOff");
export const FileText = /*#__PURE__*/ make(PFileText, "FileText");
export const Flame = /*#__PURE__*/ make(PFlame, "Flame");
/** Beta features (the Beta chip). */
export const Flask = /*#__PURE__*/ make(PFlask, "Flask");
export const Gamepad2 = /*#__PURE__*/ make(PGameController, "Gamepad2");
export const Gauge = /*#__PURE__*/ make(PGauge, "Gauge");
export const GitBranch = /*#__PURE__*/ make(PGitBranch, "GitBranch");
/** Practice problems (Train). */
export const Target = /*#__PURE__*/ make(PTarget, "Target");
export const Globe = /*#__PURE__*/ make(PGlobe, "Globe");
export const GraduationCap = /*#__PURE__*/ make(PGraduationCap, "GraduationCap");
export const Heart = /*#__PURE__*/ make(PHeart, "Heart");
export const Info = /*#__PURE__*/ make(PInfo, "Info");
export const KeyRound = /*#__PURE__*/ make(PKey, "KeyRound");
export const Languages = /*#__PURE__*/ make(PTranslate, "Languages");
export const Layers = /*#__PURE__*/ make(PStack, "Layers");
export const LayoutDashboard = /*#__PURE__*/ make(PSquaresFour, "LayoutDashboard");
export const Lightbulb = /*#__PURE__*/ make(PLightbulb, "Lightbulb");
export const Link2 = /*#__PURE__*/ make(PLink, "Link2");
export const ListChecks = /*#__PURE__*/ make(PListChecks, "ListChecks");
export const Lock = /*#__PURE__*/ make(PLock, "Lock");
export const LogIn = /*#__PURE__*/ make(PSignIn, "LogIn");
export const LogOut = /*#__PURE__*/ make(PSignOut, "LogOut");
export const Mail = /*#__PURE__*/ make(PEnvelope, "Mail");
export const Maximize2 = /*#__PURE__*/ make(PArrowsOutSimple, "Maximize2");
export const Menu = /*#__PURE__*/ make(PList, "Menu");
export const MessageCircleQuestion = /*#__PURE__*/ make(PChatCircleDots, "MessageCircleQuestion");
export const Moon = /*#__PURE__*/ make(PMoon, "Moon");
export const MoreHorizontal = /*#__PURE__*/ make(PDotsThree, "MoreHorizontal");
export const Mountain = /*#__PURE__*/ make(PMountains, "Mountain");
export const Newspaper = /*#__PURE__*/ make(PNewspaper, "Newspaper");
export const NotebookPen = /*#__PURE__*/ make(PNotePencil, "NotebookPen");
export const PanelLeft = /*#__PURE__*/ make(PSidebar, "PanelLeft");
export const PanelLeftClose = /*#__PURE__*/ make(PSidebarSimple, "PanelLeftClose");
export const PanelLeftOpen = /*#__PURE__*/ make(PSidebarSimple, "PanelLeftOpen");
export const Paperclip = /*#__PURE__*/ make(PPaperclip, "Paperclip");
export const Pause = /*#__PURE__*/ make(PPause, "Pause");
export const Pencil = /*#__PURE__*/ make(PPencilSimple, "Pencil");
export const Play = /*#__PURE__*/ make(PPlay, "Play");
export const Plus = /*#__PURE__*/ make(PPlus, "Plus");
export const Receipt = /*#__PURE__*/ make(PReceipt, "Receipt");
export const Repeat = /*#__PURE__*/ make(PRepeat, "Repeat");
export const RotateCcw = /*#__PURE__*/ make(PArrowCounterClockwise, "RotateCcw");
export const Scale = /*#__PURE__*/ make(PScales, "Scale");
export const Search = /*#__PURE__*/ make(PMagnifyingGlass, "Search");
export const Send = /*#__PURE__*/ make(PPaperPlaneRight, "Send");
export const Settings = /*#__PURE__*/ make(PGearSix, "Settings");
export const Share = /*#__PURE__*/ make(PExport, "Share");
export const Sigma = /*#__PURE__*/ make(PSigma, "Sigma");
export const SlidersHorizontal = /*#__PURE__*/ make(PSlidersHorizontal, "SlidersHorizontal");
export const Sparkles = /*#__PURE__*/ make(PSparkle, "Sparkles");
export const Cube = /*#__PURE__*/ make(PCube, "Cube");
export const Star = /*#__PURE__*/ make(PStar, "Star");
export const Sun = /*#__PURE__*/ make(PSun, "Sun");
export const Trash2 = /*#__PURE__*/ make(PTrash, "Trash2");
export const TriangleAlert = /*#__PURE__*/ make(PWarning, "TriangleAlert");
export const User = /*#__PURE__*/ make(PUser, "User");
export const UserRound = /*#__PURE__*/ make(PUser, "UserRound");
export const X = /*#__PURE__*/ make(PX, "X");
export const Cookie = /*#__PURE__*/ make(PCookie, "Cookie");
export const Database = /*#__PURE__*/ make(PDatabase, "Database");
export const Prohibit = /*#__PURE__*/ make(PProhibit, "Prohibit");
export const ShieldCheck = /*#__PURE__*/ make(PShieldCheck, "ShieldCheck");
export const Calculator = /*#__PURE__*/ make(PCalculator, "Calculator");
export const Plugs = /*#__PURE__*/ make(PPlugs, "Plugs");
export const Robot = /*#__PURE__*/ make(PRobot, "Robot");
export const Terminal = /*#__PURE__*/ make(PTerminal, "Terminal");
export const UserMinus = /*#__PURE__*/ make(PUserMinus, "UserMinus");
/** The Library page (the reading list). */
export const Books = /*#__PURE__*/ make(PBooks, "Books");
/** The Knowledge menu: dictionary, physicists, library, train. */
export const Brain = /*#__PURE__*/ make(PBrain, "Brain");
/** Dictionary categories: phenomenon, instrument, unit (concept is Lightbulb). */
export const Lightning = /*#__PURE__*/ make(PLightning, "Lightning");
export const Microscope = /*#__PURE__*/ make(PMicroscope, "Microscope");
export const Ruler = /*#__PURE__*/ make(PRuler, "Ruler");
