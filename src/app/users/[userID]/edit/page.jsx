// 'use client';
import { updateUser } from '@/app/lib/action';
import { getUserById } from '@/app/lib/data';
import { Button, Input, Label, Modal, TextField } from '@heroui/react';

const EditUserPage = async ({ params }) => {
    const { userID } = await params;
    const user = await getUserById(userID);
    console.log(user);

    const updateUserWrapper = async (formData) => {
        'use server'
        // 'use client';
        return updateUser(userID, formData);
    };
    return (
        <div>
            <h3>Edit User: {user?.name}</h3>
            <div className='w-1/2 mx-auto'>
                <form action={updateUserWrapper} className="flex flex-col gap-4">
                    <TextField className="w-full" name="name" type="text" defaultValue={user?.name}>
                        <Label>Name</Label>
                        <Input placeholder="Enter your name" />
                    </TextField>
                    <TextField className="w-full" name="email" type="email" defaultValue={user?.email}>
                        <Label>Email</Label>
                        <Input placeholder="Enter your email" />
                    </TextField>
                    <TextField className="w-full" name="role" type="text" defaultValue={user?.role}>
                        <Label>Role</Label>
                        <Input placeholder="Enter your role" />
                    </TextField>
                    <Modal.Footer>
                        <Button slot="close" variant="secondary">
                            Cancel
                        </Button>
                        <Button type="submit" slot="close">Update User</Button>
                    </Modal.Footer>
                </form>
            </div>
        </div>
    );
};

export default EditUserPage;