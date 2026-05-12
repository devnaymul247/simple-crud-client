import { getUserById } from '@/app/lib/data';
import React from 'react';

const UserDetailPage = async ({params}) => {
    const { userID } = await params;
    const user = await getUserById(userID);
    return (
        <div>
            <h2>User Details: {user.name}</h2>
        </div>
    );
};

export default UserDetailPage;