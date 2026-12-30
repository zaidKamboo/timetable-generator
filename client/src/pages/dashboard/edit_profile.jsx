import { memo, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import Sidebar from '../../components/dashboard/dashboard_components/sidebar';
import Navbar from '../../components/common/navbar';
import Footer from '../../components/common/footer';
import EditProfileForm from '../../components/dashboard/profile/edit_profile_form';
import { fetchProfile } from '../../store/slices/profile_slice';
import { showAlert } from '../../store/slices/alert_slice';
import { DocTitle } from '../../utils';
import { makeSelectCollapsed, makeSelectUser } from '../../store/selectors';

const EditProfile = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const collapsed = useSelector(makeSelectCollapsed);
    const user = useSelector(makeSelectUser);

    useEffect(() => {
        if (!user?.email) navigate("/")
        document.title = DocTitle + "Edit Profile"
        try {
            dispatch(fetchProfile(user._id))
        } catch (error) {
            dispatch(showAlert({ type: "danger", message: error?.message }))
        }
    }, [user])
    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-gray-100 dark:bg-gray-900">
            <Sidebar />
            <div className={`flex-1 flex flex-col ${collapsed ? 'lg:ml-[4vw]' : 'lg:ml-[19vw]'}`}>
                <Navbar />
                <EditProfileForm />
                <Footer className="mt-auto" />
            </div>
        </div>
    )
}

export default memo(EditProfile);