import { memo, useMemo } from 'react';
import { Route, Routes } from 'react-router-dom';

import Home from './home';
import FeaturesPage from './features_page';
import Contact from './contact';
import SignUp from './sign_up';
import GetStarted from './get_started';
import LoginPage from './login';
import Dashboard from './dashboard';
import Alert from '../components/common/alert';
import Settings from './dashboard/settings';
import CreateTimetable from "./dashboard/create_timetable";
import ViewTimetables from "./dashboard/view_timetables";
import AnalyzeUsers from "./dashboard/analytics/analyze_users";
import AnalyzeTimetables from "./dashboard/analytics/analyze_timetables";
import AnalyzeTimetable from "./dashboard/analytics/analyze_timetable";
import Analytics from './dashboard/analytics/analytics';
import PP from './privacy.policy';
import TermsOfService from './terms.of.service'
import AnalyzeMessages from './dashboard/analytics/analyze_messages';
import AddTestimonial from './add_testimonial';
import ViewYourTimetables from './dashboard/view_your_timetables/view_your_timetables';
import EditTimetable from './dashboard/edit_timetable';
import EditTestimonial from './edit_testimonial';
import VisualizeTimetable from './visualize_timetable';
import Profile from './dashboard/profile';
import EditProfile from './dashboard/edit_profile';
import ViewYourTimetable from './dashboard/view_your_timetables/view_your_timetable';
import AddCollaborators from './dashboard/view_your_timetables/add_collaborators';
import Spinner from '../components/common/spinner';
import TopLoadingBar from '../components/common/top_loading_bar';
import AnalyzeTestimonials from './dashboard/analytics/analyze_testimonials';
import ManageCollaborators from './dashboard/view_your_timetables/manage_collaborators';
import AnalyzeProfiles from './dashboard/analytics/analyze_profiles';
import AnalyzeSettings from './dashboard/analytics/analyze_settings';
import NotFound from './not_found';
import AddDepartment from './dashboard/add_department';
import AddCourse from './dashboard/add_course';
import AddClass from './dashboard/add_class';
import ManageDepartments from "./dashboard/manage_departments";
import EditDepartment from "./dashboard/edit_department";
import ManageCourses from './dashboard/manage_courses';
import EditCourse from './dashboard/edit_course';
import ManageClasses from './dashboard/manage_classes';
import EditClass from './dashboard/edit_class';

const AllRoutes = () => {
    const routes = useMemo(() => [
        { path: '/', element: <Home /> },
        { path: '/signup', element: <SignUp /> },
        { path: '/login', element: <LoginPage /> },
        { path: '/features', element: <FeaturesPage /> },
        { path: '/contactUs', element: <Contact /> },
        { path: '/getStarted', element: <GetStarted /> },
        { path: '/dashboard', element: <Dashboard /> },
        { path: '/dashboard/profile', element: <Profile /> },
        { path: '/dashboard/profile/editProfile/:id', element: <EditProfile /> },
        { path: '/dashboard/createTimetable', element: <CreateTimetable /> },
        { path: '/dashboard/viewTimetables', element: <ViewTimetables /> },
        { path: '/dashboard/viewYourTimetables', element: <ViewYourTimetables /> },
        { path: '/dashboard/viewYourTimetable/:id', element: <ViewYourTimetable /> },
        { path: '/dashboard/addCollaborators/:id', element: <AddCollaborators /> },
        { path: '/dashboard/manageCollaborators/:id', element: <ManageCollaborators /> },
        { path: '/dashboard/editTimetable/:id', element: <EditTimetable /> },
        { path: '/dashboard/visualizeTimetable', element: <VisualizeTimetable /> },
        { path: '/dashboard/analytics', element: <Analytics /> },
        { path: '/dashboard/analytics/timetables', element: <AnalyzeTimetables /> },
        { path: '/dashboard/analytics/timetable/:id', element: <AnalyzeTimetable /> },
        { path: '/dashboard/analytics/users', element: <AnalyzeUsers /> },
        { path: '/dashboard/analytics/messages', element: <AnalyzeMessages /> },
        { path: '/dashboard/analytics/testimonials', element: <AnalyzeTestimonials /> },
        { path: '/dashboard/analytics/profiles', element: <AnalyzeProfiles /> },
        { path: '/dashboard/analytics/settings', element: <AnalyzeSettings /> },
        { path: '/dashboard/manageDepartments', element: <ManageDepartments /> },
        { path: '/dashboard/addDepartment', element: <AddDepartment /> },
        { path: '/dashboard/editDepartment/:id', element: <EditDepartment /> },
        { path: '/dashboard/manageCourses', element: <ManageCourses /> },
        { path: '/dashboard/addCourse', element: <AddCourse /> },
        { path: '/dashboard/editCourse/:id', element: <EditCourse /> },
        { path: '/dashboard/manageClasses', element: <ManageClasses /> },
        { path: '/dashboard/addClass', element: <AddClass /> },
        { path: '/dashboard/editClass/:id', element: <EditClass /> },
        { path: '/dashboard/settings', element: <Settings /> },
        { path: '/privacyPolicy', element: <PP /> },
        { path: '/termsOfService', element: <TermsOfService /> },
        { path: '/addTestimonial', element: <AddTestimonial /> },
        { path: '/editTestimonial/:id', element: <EditTestimonial /> },
        { path: '*', element: <NotFound /> },
    ], []);

    return (
        <>
            <TopLoadingBar />
            <Alert />
            <Spinner />
            <Routes>
                {routes.map(({ path, element }, index) =>
                    <Route key={index} exact path={path} element={element} />
                )}
            </Routes>
        </>
    );
};

export default memo(AllRoutes);
