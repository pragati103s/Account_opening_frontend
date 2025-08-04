import React, {useState, useEffect} from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import axios from 'axios';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import Button from '@mui/material/Button'

function Pmprint( user_name) {

  console.log(user_name.user_name)

  // column headings 
  const columns = [
    { id: 'sid', label: 'S. No.', minWidth: 30 },
    { id: 'requester_name', label: 'Requester Name', minWidth: 120 },
    { id: 'req_designation', label: 'Requester Designation', minWidth: 150 },
    { id: 'project_name', label: 'Project Name', minWidth: 120 },
    { id: 'division_name', label: 'Division Name', minWidth: 150 },
    { id: 'description', label: 'Description', minWidth: 100 },
    { id: 'print_size', label: 'Page Size', minWidth: 100 },
    { id: 'date', label: 'Date', minWidth: 50 },
    
    { id: 'project_manager', label: 'Project Manager', minWidth: 120 },
    { id: 'pm_approval', label: 'PM Approval', minWidth: 50 },
//     { id: 'division_head', label: ' Head', minWidth: 120 },
//     { id: 'head_approval', label: 'Head Approval', minWidth: 50 },
//     { id: 'director_approval', label: 'Director Approval', minWidth: 
//   50 },
   
  ];
  

// Row data from api in table
  const [directorTableRow, setDirectorTableRow] = useState([])

  const [disabledButtons, setDisabledButtons] = useState({});
  const [accept_btn, setAccept_btn] = useState(false)
  const [reject_btn, setReject_btn] = useState(false)

var username = user_name.user_name
console.log(username)


  useEffect(()=>{
    const  ary = { "user_name" : user_name.user_name}
 
    console.log(ary)
    // axios.post(`http://localhost:5000/acc_req_pm/${username}`)
    axios.post(`http://localhost:5000/print_pm`, ary).then((response)=>{
        console.log(response.data)
        setDirectorTableRow(response.data)
       
    })
},[])
const rows = directorTableRow
console.log(rows)


const accept = "Accept";
const reject = "Reject"

// Function to handle the button click and update the row's data
const handleButtonClick_accept = (rowData) => {

  // Send an API request to update the data with rowData.id or other unique identifier
  console.log(rowData)
 
  const id = parseInt(rowData.sid)
  console.log(accept)
  console.log(id )
  const value = {
    "pm_approval": accept
  }
  console.log(value)
  axios.put(`http://localhost:5000/udate_pm_approval_print/${id}`, value )
  .then((response)=>{
     console.log(response.data) 
  }) 
  // Update rowStatus to reflect the new status

  console.log(rowData.id)
  // setAccept_btn(true)
};

const handleButtonClick_reject = (rowData) => {


  // Send an API request to update the data with rowData.id or other unique identifier
  const id = rowData.sid
  console.log(id)
  console.log(id)
  console.log(reject)
  const value = {
    "pm_approval": reject
  }
  // console.log(value)
  axios.put(`http://localhost:5000/udate_pm_approval_print/${id}`, value )
  .then((response)=>{ 
     console.log(response.data) 
  }) 
  // Update rowStatus to reflect the new status

  console.log(rowData.id)
};



 

  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  return (
    <>
    <div className='App'>
    <h3>Project Manager Approval Print Form  </h3>
    </div>
    
    <Paper sx={{ width: '100%', overflow: 'hidden' }}>
      <TableContainer sx={{ maxHeight: 640 }}>
        <Table stickyHeader aria-label="sticky table">
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  style={{ minWidth: column.minWidth }}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row) => {
                return (
                  <TableRow hover role="checkbox" tabIndex={-1} key={row.code}>
                    {columns.map((column) => {
                      const value = row[column.id];
                      return (
                        <TableCell key={column.id} align={column.align}>
                          {column.format && typeof value === 'number'
                            ? column.format(value)
                            : value}
                        </TableCell>
                        
                      );
                    })}

                      <TableCell> 
                      {/* <Button
                    variant='contained'
                    onClick={() => handleButtonClick_accept(row)}
                    disabled={disabledButtons[row.sid]?.accept}
                  >
                    Accept
                  </Button>
                  <Button
                    variant='contained'
                    onClick={() => handleButtonClick_reject(row)}
                    disabled={disabledButtons[row.sid]?.reject}
                  >
                    Reject
                  </Button> */}

                        <Button variant='contained'  onClick={() => handleButtonClick_accept(row)}   disabled={accept_btn}>
                         { accept}
                        </Button>
                        <Button  variant='contained'  onClick={() => handleButtonClick_reject(row)}  disabled={reject_btn} >
                         {reject}
                        </Button>
                      </TableCell>
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[10, 25, 100]}
        component="div"
        count={rows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
    </>
  );
}

export default Pmprint;
