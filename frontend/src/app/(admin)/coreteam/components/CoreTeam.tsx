'use client'

import IconifyIcon from '@/components/wrappers/IconifyIcon'
import Link from 'next/link'
import React, { useState } from 'react'
import { Card, CardFooter, CardTitle, Col, Row } from 'react-bootstrap'
import AddTeamDrawer from './AddTeamDrawer'
import { useDeleteTeamMutation, useGetTeamsQuery } from '@/store/coreTeamApi'
import { toast } from 'react-toastify'
import Swal from 'sweetalert2'
import EditTeamDrawer from './EditTeamDrawer'

const CoreTeam = () => {
  const [search, setSearch] = useState('')

  // pagination
  const [page, setPage] = useState(1)
  const itemPerpage = 10

  // selected ids
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  const { data: coreTeam = [], isLoading, isError } = useGetTeamsQuery()

  const [deleteTeam] = useDeleteTeamMutation()

  // search
  const searchTeam = coreTeam.filter((team) =>
    [team.name, team.designation, team.email, team.mobile, team.joiningDate, team.status].join('').toLowerCase().includes(search.toLowerCase()),
  )

  // pagination
  const startIndex = (page - 1) * itemPerpage
  const endIndex = startIndex + itemPerpage
  const currentItems = searchTeam.slice(startIndex, endIndex)

  const totalPages = Math.ceil(searchTeam.length / itemPerpage)

  // SINGLE CHECKBOX
  const handleSelect = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  // SELECT ALL
  const handleSelectAll = () => {
    if (selectedIds.length === currentItems.length) {
      setSelectedIds([])
    } else {
      setSelectedIds(currentItems.map((team) => team._id))
    }
  }

  // SINGLE DELETE
  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: 'You want to delete this team?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',
    })

    if (!result.isConfirmed) return

    try {
      await deleteTeam(id).unwrap()

      toast.success('Team deleted successfully')
    } catch (error) {
      console.log(error)

      toast.error('Something went wrong')
    }
  }

  // BULK DELETE
  const handleBulkDelete = async () => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: `Delete ${selectedIds.length} selected teams?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete all!',
      cancelButtonText: 'Cancel',
    })

    if (!result.isConfirmed) return

    try {
      await Promise.all(selectedIds.map((id) => deleteTeam(id).unwrap()))

      toast.success('Selected teams deleted successfully')

      setSelectedIds([])
    } catch (error) {
      console.log(error)

      toast.error('Bulk delete failed')
    }
  }

  if (isLoading) return <div>Loading...</div>

  if (isError) return <div>Error...</div>

  return (
    <>
      <Row>
        <Col xl={12}>
          <Card>
            {/* HEADER */}
            <div className="d-flex card-header justify-content-between align-items-center">
              <div>
                <CardTitle as={'h4'}>All Team List</CardTitle>
              </div>

              <div className="d-flex align-items-center gap-2 flex-wrap">
                {/* BULK DELETE BUTTON */}
                {selectedIds.length > 0 && (
                  <button type="button" className="btn btn-danger btn-sm" onClick={handleBulkDelete}>
                    Delete Selected ({selectedIds.length})
                  </button>
                )}

                {/* ADD BUTTON */}
                <AddTeamDrawer />

                {/* SEARCH */}
                <div className="position-relative ms-2 d-none d-md-block">
                  <input
                    type="search"
                    className="form-control form-control-sm ps-4"
                    placeholder="Search..."
                    autoComplete="off"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />

                  <IconifyIcon icon="solar:magnifer-linear" className="position-absolute top-50 start-0 translate-middle-y ms-2 text-muted" />
                </div>
              </div>
            </div>

            {/* TABLE */}
            <div className="table-responsive">
              <table className="table align-middle mb-0 table-hover table-centered table-bordered">
                <thead className="bg-light-subtle">
                  <tr>
                    <th style={{ width: 20 }}>
                      <div className="form-check">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          checked={currentItems.length > 0 && selectedIds.length === currentItems.length}
                          onChange={handleSelectAll}
                        />
                      </div>
                    </th>

                    <th>Sr No.</th>
                    <th>Employee Name</th>
                    <th>Designation</th>
                    <th>Email Address</th>
                    <th>Mobile No</th>
                    <th>Joining Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {currentItems.length > 0 ? (
                    currentItems.map((team, i) => (
                      <tr key={team._id}>
                        {/* CHECKBOX */}
                        <td>
                          <div className="form-check">
                            <input
                              type="checkbox"
                              className="form-check-input"
                              checked={selectedIds.includes(team._id)}
                              onChange={() => handleSelect(team._id)}
                            />
                          </div>
                        </td>

                        <td>{i + 1}</td>

                        <td>
                          <Link href="" className="fw-medium">
                            {team.name}
                          </Link>
                        </td>

                        <td>{team.designation}</td>

                        <td>{team.email}</td>

                        <td>{team.mobile}</td>

                        <td>
                          {new Date(team.joiningDate).toLocaleDateString('en-GB', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </td>

                        <td>
                          <span className={`badge bg-${team.status === 'active' ? 'success' : 'danger'}`}>{team.status}</span>
                        </td>

                        {/* ACTION */}
                        <td>
                          <div className="d-flex gap-2">
                            <EditTeamDrawer team={team} />

                            <button type="button" className="btn btn-soft-danger btn-sm" onClick={() => handleDelete(team._id)}>
                              <IconifyIcon icon="solar:trash-bin-minimalistic-2-broken" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={9} className="text-center">
                        No Team found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* PAGINATION */}
            <CardFooter className="border-top">
              <nav>
                <ul className="pagination justify-content-end mb-0">
                  {/* PREVIOUS */}
                  <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                    <button type="button" className="page-link" disabled={page === 1} onClick={() => setPage((prev) => prev - 1)}>
                      Previous
                    </button>
                  </li>

                  {/* PAGE */}
                  {Array.from({ length: totalPages }, (_, index) => {
                    const pageNumber = index + 1

                    return (
                      <li key={pageNumber} className={`page-item ${page === pageNumber ? 'active' : ''}`}>
                        <button type="button" className="page-link" onClick={() => setPage(pageNumber)}>
                          {pageNumber}
                        </button>
                      </li>
                    )
                  })}

                  {/* NEXT */}
                  <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
                    <button type="button" className="page-link" disabled={page === totalPages} onClick={() => setPage((prev) => prev + 1)}>
                      Next
                    </button>
                  </li>
                </ul>
              </nav>
            </CardFooter>
          </Card>
        </Col>
      </Row>
    </>
  )
}

export default CoreTeam
