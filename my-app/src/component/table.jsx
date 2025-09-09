import React from 'react'
import { Table } from "react-bootstrap";

function table() {

    const data2 = [
        { id: 1, nama_lengkap: "Vanesa Allea Aldrick", nama_belakang: "Aldrick,"}
    ]
    <div style={{ width: "700px", marginleftl: "10"}}>
     <h1>Materi mapping table</h1>
     <Table striped borderred hover>
     <thead>
        <tr>
            <th>#</th>
            <th>full name</th>
            <th>last name</th>
            <th>eser name</th>
        </tr>
     </thead>
     <tbody>
        <tr>
            <td>1</td>
            <td>jacob</td>
            <td>thorton</td>
            <td>@fat</td>
        </tr>
        <tr>
            <td>2</td>
            <td>jacob</td>
        </tr>
     </tbody>
     </Table>
    </div>
}

export default table