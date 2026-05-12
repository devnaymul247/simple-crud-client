"use client";

import Link from "next/link";
import { Button, Table } from "@heroui/react";

const UsersTable = ({ users, deleteUser }) => {
  
  const handleDeleteUser = async (id) => {
    await deleteUser(id);
  };

  return (
    <div className="mt-4">
      <Table>
        <Table.ScrollContainer>
          <Table.Content className="min-w-[600px]">
            <Table.Header>
              <Table.Column isRowHeader>Name</Table.Column>
              <Table.Column>Role</Table.Column>
              <Table.Column>Email</Table.Column>
              <Table.Column>Status</Table.Column>
            </Table.Header>

            <Table.Body>
              {users.map((user) => (
                <Table.Row key={user._id}>
                  <Table.Cell>{user.name}</Table.Cell>
                  <Table.Cell>{user.role}</Table.Cell>
                  <Table.Cell>{user.email}</Table.Cell>

                  <Table.Cell className="flex gap-2">
                    <Link href={`/users/${user._id}`}>
                      <Button variant="outline">View</Button>
                    </Link>

                    <Link href={`/users/${user._id}/edit`}>
                      <Button variant="secondary">Edit</Button>
                    </Link>

                    <Button
                      variant="danger"
                      onClick={() => handleDeleteUser(user._id)}
                    >
                      Delete
                    </Button>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </div>
  );
};

export default UsersTable;