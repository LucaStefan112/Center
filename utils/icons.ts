import {
  FaAngleDown,
  FaAngleLeft,
  FaAngleRight,
  FaAngleUp,
  FaBars,
  FaBell,
  FaBuilding,
  FaChartBar,
  FaCog,
  FaEdit,
  FaIdBadge,
  FaPlus,
  FaProjectDiagram,
  FaSave,
  FaSignOutAlt,
  FaTachometerAlt,
  FaTasks,
  FaTimes,
  FaTrash,
  FaUser,
  FaUsers,
  FaUsersCog,
  FaHourglassStart,
  FaCalendar,
  FaShoppingCart,
} from "react-icons/fa";
import { GrSquare } from "react-icons/gr";
import { MdSubdirectoryArrowRight, MdLabel } from "react-icons/md";
import {
  FaArrowTrendUp,
  FaRegCirclePause,
  FaRegCircleCheck,
} from "react-icons/fa6";
import {
  CiTextAlignJustify,
  CiCalendarDate,
  CiSquareCheck,
  CiTimer,
  CiFileOn,
  CiCircleList,
  CiBoxList,
} from "react-icons/ci";
import { TbNumber123, TbCancel } from "react-icons/tb";
import { IoIosInformationCircle, IoMdCloudUpload } from "react-icons/io";
import { FaCrown } from "react-icons/fa";
import { MdAdminPanelSettings } from "react-icons/md";
import { IoApps } from "react-icons/io5";

const IconManager = {
  Dashboard: FaTachometerAlt,
  Process: FaTasks,
  Project: FaProjectDiagram,
  Step: GrSquare,
  User: FaUsers,
  Organization: FaBuilding,
  Profile: FaUser,
  Plans: FaShoppingCart,
  Notification: FaBell,
  Logout: FaSignOutAlt,
  Team: FaUsersCog,
  Role: FaIdBadge,
  ArrowLeft: FaAngleLeft,
  ArrowRight: FaAngleRight,
  ArrowDown: FaAngleDown,
  ArrowUp: FaAngleUp,
  BurgerMenu: FaBars,
  Settings: FaCog,
  Reports: FaChartBar,
  Delete: FaTrash,
  Add: FaPlus,
  Save: FaSave,
  Close: FaTimes,
  Check: CiSquareCheck,
  Edit: FaEdit,
  ChildArrow: MdSubdirectoryArrowRight,
  Label: MdLabel,
  Info: IoIosInformationCircle,
  Calendar: FaCalendar,
  Upload: IoMdCloudUpload,

  // Form Fields Icons
  TextField: CiTextAlignJustify,
  NumberField: TbNumber123,
  DateField: CiCalendarDate,
  CheckField: CiSquareCheck,
  TimeField: CiTimer,
  FileField: CiFileOn,
  SelectField: CiCircleList,
  MultiSelectField: CiBoxList,

  // Status Icons
  NotStarted: FaHourglassStart,
  InProgress: FaArrowTrendUp,
  OnHold: FaRegCirclePause,
  Done: FaRegCircleCheck,
  Canceled: TbCancel,

  // User Types
  Owner: FaCrown,
  Admin: MdAdminPanelSettings,

  // Services:
  Services: IoApps,
};

export default IconManager;
