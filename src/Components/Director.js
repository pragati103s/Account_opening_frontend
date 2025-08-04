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


function Director() {

  // column headings 
  const columns = [
    { id: 'sid', label: 'S. No.', minWidth: 30 },
    { id: 'requester_name', label: 'Requester Name', minWidth: 120 },
    { id: 'req_designation', label: 'Requester Designation', minWidth: 150 },
    { id: 'project_name', label: 'Project Name', minWidth: 120 },
    { id: 'division_name', label: 'Division Name', minWidth: 150 },
    { id: 'opening_date', label: 'Account Opening Date', minWidth: 100 },
    { id: 'expiry_date', label: 'Account Expiry Date', minWidth: 100 },
    { id: 'disk_quota_required', label: 'Disk-Quota Required', minWidth: 50 },
    { id: 'facility_required', label: 'Facility Required', minWidth: 120 },
    { id: 'project_manager', label: 'Project Manager', minWidth: 120 },
    { id: 'pm_approval', label: 'PM Approval', minWidth: 50 },
    { id: 'division_head', label: ' Head', minWidth: 120 },
    { id: 'head_approval', label: 'Head Approval', minWidth: 50 },
    { id: 'director_approval', label: 'Director Approval', minWidth: 50 },
    // { id: '', label: 'Button', minWidth: 50 },
   
  ];
  

// Row data from api in table
  const [directorTableRow, setDirectorTableRow] = useState([])
 

  useEffect(()=>{
    axios.get("http://localhost:5000/acc_req_director")
    .then((response)=>{
      
        console.log(response.data)
        setDirectorTableRow(response.data)
        // setRowStates(response.map(() => false)); 
       
    }) 
   
},[])
const rows = directorTableRow
console.log(rows)


const [isAcceptDisabled, setIsAcceptDisabled] = useState(false);
const [isRejectDisabled, setIsRejectDisabled] = useState(false);




const accept = "Accept";
const reject = "Reject"

// Function to handle the button click and update the row's data
const handleButtonClick_accept = (rowData) => {
  // Send an API request to update the data with rowData.id or other unique identifier
  const id = parseInt(rowData.sid)
  console.log(accept)
  console.log(id )
  const value = {
    "director_approval": accept
  }
  // console.log(value)
  axios.put(`http://localhost:5000/udate_director_approval/${id}`, value )
  .then((response)=>{
     console.log(response.data) 
  }) 
  // Update rowStatus to reflect the new status

  console.log(rowData.id)

  // setIsAcceptDisabled(true);
  // setIsRejectDisabled(true);
};

const handleButtonClick_reject = (rowData) => {
  // Send an API request to update the data with rowData.id or other unique identifier
  const id = rowData.sid
  console.log(id)
  console.log(id)
  console.log(reject)
  const value = {
    "director_approval": reject
  }
  // console.log(value)
  axios.put(`http://localhost:5000/udate_director_approval/${id}`, value )
  .then((response)=>{
     console.log(response.data) 
  }) 
  // Update rowStatus to reflect the new status

  console.log(rowData.id)

  // setIsAcceptDisabled(true);
  // setIsRejectDisabled(true);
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
    <h3>Director Approval Account Opening Request Form  </h3>
    </div>
    
    <Paper sx={{ width: '100%', overflow: 'hidden' }}>
      <TableContainer sx={{ maxHeight: 840 }}>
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
                        <Button variant='contained'  onClick={() => handleButtonClick_accept(row)}   >
                         { accept}
                        </Button>
                        <Button  variant='contained'  onClick={() => handleButtonClick_reject(row)}    >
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

export default Director;
