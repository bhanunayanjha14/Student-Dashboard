import HomeIcon from '@mui/icons-material/Home';
import MiscellaneousServicesIcon from '@mui/icons-material/MiscellaneousServices';
import DashboardIcon from '@mui/icons-material/Dashboard';
import InfoIcon from '@mui/icons-material/Info';
import PermContactCalendarIcon from '@mui/icons-material/PermContactCalendar';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import AnnouncementIcon from '@mui/icons-material/Announcement';

export const SidebarData = [
    {
        title: "Home",
        icon: <HomeIcon/>,
        path: "/"
    },
    {
        title: "Services",
        icon: <MiscellaneousServicesIcon/>,
        path: "/services"
    },
    {
        title: "About",
        icon: <InfoIcon/>,
        path: "/about"
    },
    {
        title: "Contact",
        icon: <PermContactCalendarIcon/>,
        path: "/contact"
    },
    {
        title: "Profile",
        icon: <AccountCircleIcon/>,
        path: "#profile"
    },
    {
        title: "Courses",
        icon: <LocalOfferIcon/>,
        path: "#courses"
    },
    {
        title: "Dashboard",
        icon: <DashboardIcon/>,
        path: "#dashboard"
    },
    {
        title: "Information",
        icon: <AnnouncementIcon/>,
        path: "#information"
    }
]