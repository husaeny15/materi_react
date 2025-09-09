const Tabel = () => {
    return (
        <>
        <div style={{width: "400px", marginLeft: "10%"}}>   
        <h5>
            TABEL
        </h5>
        <Table striped bordered hover>
            <thead>
                <tr>
                    <th>#</th>
                    <th>full name</th>
                    <th>Last Name</th>
                    <th>Username</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>1</td>
                    <td>Jacob</td>
                    <td>Thornton</td>
                    <td>@fat</td>
                </tr>
            </tbody>
        </Table>
        </div>
    </>
    )
}

export default Tabel