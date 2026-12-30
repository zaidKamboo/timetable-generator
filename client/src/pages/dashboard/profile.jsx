import { memo, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import AddProfileForm from "../../components/dashboard/profile/add_profile_form";
import Footer from '../../components/common/footer';
import Navbar from '../../components/common/navbar';
import Sidebar from '../../components/dashboard/dashboard_components/sidebar';
import { makeSelectCollapsed, makeSelectProfile, makeSelectUser } from '../../store/selectors';
import { fetchProfile, resetProfile } from '../../store/slices/profile_slice';
import UserProfile from "../../components/dashboard/profile/user_profile";

const Profile = () => {
    const user = useSelector(makeSelectUser);
    const profile = useSelector(makeSelectProfile);
    const collapsed = useSelector(makeSelectCollapsed);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        if (!user?.email) navigate("/");
        else dispatch(fetchProfile(user._id));
        return () => dispatch(resetProfile());
    }, [user, navigate, dispatch]);

    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-gray-100 dark:bg-gray-900">
            <Sidebar />
            <div className={`flex-1 flex flex-col ${collapsed ? 'lg:ml-[4vw]' : 'lg:ml-[19vw]'}`}>
                <Navbar />
                <div className="flex-1">
                    {profile?._id ? <UserProfile /> : <AddProfileForm />}
                </div>
                <Footer className="mt-auto" />
            </div>
        </div>
    )
}

export default memo(Profile);
