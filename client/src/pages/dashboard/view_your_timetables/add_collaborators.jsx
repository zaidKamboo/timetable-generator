import { memo } from 'react';
import { useSelector } from 'react-redux';

import Sidebar from '../../../components/dashboard/dashboard_components/sidebar';
import Navbar from '../../../components/common/navbar';
import Footer from '../../../components/common/footer';
import AddCollaboratorsForm from "../../../components/dashboard/collaborator/add_collaborator_form";
import { makeSelectCollapsed } from '../../../store/selectors';

const AddCollaborators = () => {
    const collapsed = useSelector(makeSelectCollapsed);
    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-gray-100 dark:bg-gray-900">
            <Sidebar />
            <div className={`flex-1 flex flex-col w-full ${collapsed ? 'lg:ml-[4vw]' : 'lg:ml-[19vw]'}`} >
                <div className="lg:min-h-[87.9vh]">
                    <Navbar />
                    <AddCollaboratorsForm />
                </div>
                <Footer />
            </div>
        </div>
    )
}

export default memo(AddCollaborators);