
import Link from 'next/link';
import { getUsers } from '../lib/data';
import { Button, Table } from '@heroui/react';
import { addUser, deleteUser } from '../lib/action';
import UsersTable from '@/components/UsersTable';
import AddUserModal from '@/components/AddUserModal';

const UsersPage = async () => {
    const users = await getUsers();

        // const handleDeleteUser = async (id) => {
        //     'use server';
        //     await deleteUser(id);
        // }

    return (
        <div>
            <div>
                <p>Users management: {users.length}</p>
                <AddUserModal addUser={addUser}></AddUserModal>
            </div>
            <UsersTable users={users} deleteUser={deleteUser} />
        </div>
    );
};

export default UsersPage;