import React, { useEffect } from 'react';
import { useState } from 'react';

export function TableList() {
    const [data, setData] = useState([]);
    const [list, setList] = useState(""); //value setValue action setAction
    const [isEditing, setIsEditing] = useState(null);
    const [editData, setEditData] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        if (list.trim() === "") return;

        const newList = {
            id: Date.now(), //number random string
            list
        };

        setData([...data, newList]);
        setList("");
    };

    const handleDelete = (id) => {
        setData(data.filter((item) => item.id !== id));
    };

    const handleEdit = (item) => {
        setIsEditing(item.id);
        setEditData(item.list);
    };

    const handleSave = (id) => {
        setData(
            data.map((item) =>
                item.id === id ? { ...item, list: editData } : item
            )
        );
        setIsEditing(null); 

    };

    return (
        <div className="container">
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Add Todo List"
                    style={{ width: "900px" }}
                    value={list}
                    onChange={(e) => setList(e.target.value)}
                />
                <button>Add</button>
            </form>
            <table border="black" cellPadding="8">
                <thead>
                    <tr>
                        <th style={{ width: "900px" }}>Todo List</th>
                        <th style={{ width: "500px" }}>Action</th>
                    </tr>
                </thead>
                {data.length > 0 && (
                    <tbody>
                        {data.map((item) => (
                            <tr key={item.id}>
                                <td>{item.list}</td>
                                <td>
                                    {isEditing === item.id ? (
                                        <div>
                                            <input
                                                type="text"
                                                value={editData}
                                                onChange={(e) => setEditData(e.target.value)}>
                                            </input>
                                            <button type='button' onClick={() => handleSave(item.id)}>Save</button>
                                        </div>
                                    ) : (
                                        null
                                    )}
                                    <input type="checkbox" value={item.list}
                                        onChange={(e) => setList(e.value)} />
                                    <button type='button' onClick={() => handleDelete(item.id)}
                                        style={{ backgroundColor: 'red', color: 'white' }}>
                                        Delete
                                    </button>
                                    <button type='button' onClick={() => handleEdit(item)}
                                        style={{ backgroundColor: 'green', color: 'white' }}>
                                        Edit
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                )}
            </table>
        </div>
    );
};


export default TableList;