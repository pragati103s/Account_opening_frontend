import React, { useState } from 'react';
import { Paper, TableContainer, Table, TableHead, TableBody, TableRow, TableCell, Button, TablePagination } from '@mui/material';

function MyTable({ columns, rows }) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [disabledButtons, setDisabledButtons] = useState({});

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleButtonClick_accept = (row) => {
    setDisabledButtons({
      ...disabledButtons,
      [row.code]: {
        accept: true,
        reject: false
      }
    });
    // Add your logic to handle the accept action
  };

  const handleButtonClick_reject = (row) => {
    setDisabledButtons({
      ...disabledButtons,
      [row.code]: {
        accept: false,
        reject: true
      }
    });
    // Add your logic to handle the reject action
  };

  return (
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
                      <Button
                        variant='contained'
                        onClick={() => handleButtonClick_accept(row)}
                        disabled={disabledButtons[row.code] && disabledButtons[row.code].accept}
                      >
                        Accept
                      </Button>
                      <Button
                        variant='contained'
                        onClick={() => handleButtonClick_reject(row)}
                        disabled={disabledButtons[row.code] && disabledButtons[row.code].reject}
                      >
                        Reject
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
  );
}

export default MyTable;
