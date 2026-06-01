'use client'

import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import userImg from '@/assets/images/users/avatar-1.jpg'
import CustomFlatpickr from '@/components/CustomFlatpickr'

type Status = 'new' | 'scheduled' | 'progress' | 'completed'

type Task = {
  id: number
  title: string
  status: Status
  time: Date
}

const KanBan = () => {
  const [show, setShow] = useState(false)
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: 'Ticket No 1 Lead Management', status: 'new', time: new Date() },
    { id: 2, title: 'Client Meeting Monday', status: 'scheduled', time: new Date() },
    { id: 3, title: 'Design UI Fix', status: 'progress', time: new Date() },
    { id: 4, title: 'Deployment Done', status: 'completed', time: new Date() },
  ])

  const getBg = (status: Status) => {
    switch (status) {
      case 'new':
        return 'bg-info'
      case 'scheduled':
        return 'bg-primary'
      case 'progress':
        return 'bg-warning'
      case 'completed':
        return 'bg-success'
    }
  }

  const onDragStart = (e: any, id: number) => {
    e.dataTransfer.setData('taskId', id)
  }

  const onDrop = (e: any, status: Status) => {
    const id = e.dataTransfer.getData('taskId')

    setTasks((prev) => prev.map((task) => (task.id === Number(id) ? { ...task, status } : task)))
  }

  const allowDrop = (e: any) => e.preventDefault()

  const renderTasks = (status: Status) =>
    tasks
      .filter((task) => task.status === status)
      .map((task) => (
        <div key={task.id} onClick={() => setShow(true)}>
          <div
            draggable
            onDragStart={(e) => onDragStart(e, task.id)}
            className={`d-flex align-items-center cursor-pointer mb-2 gap-2 ${getBg(status)} p-2 text-white rounded-1`}>
            <div className="rounded bg-light d-flex align-items-center justify-content-center">
              <Image src={userImg} alt="user" className="rounded" width={30} height={30} />
            </div>
            <div>
              <span className="text-white fw-medium fs-15">{task.title}</span>
              <p className="text-white mb-0 mt-0 fs-13">
                <span>🕛 </span>
                {task.time.toLocaleString('en-IN', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
          </div>
        </div>
      ))

  return (
    <>
      <section className="mt-2">
        <div className="table-responsive">
          <table className="table align-middle mb-0 table-hover table-centered table-bordered">
            <thead className="bg-light-subtle">
              <tr>
                <th>
                  ✉️ New task <span>{tasks.filter((t) => t.status === 'new').length}</span>
                </th>
                <th>
                  📅 Scheduled <span>{tasks.filter((t) => t.status === 'scheduled').length}</span>
                </th>
                <th>
                  🛠️ In progress <span>{tasks.filter((t) => t.status === 'progress').length}</span>
                </th>
                <th>
                  ✅ Completed <span>{tasks.filter((t) => t.status === 'completed').length}</span>
                </th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td onDrop={(e) => onDrop(e, 'new')} onDragOver={allowDrop} style={{ width: '200px', maxWidth: '200px' }}>
                  {renderTasks('new')}
                </td>

                <td onDrop={(e) => onDrop(e, 'scheduled')} onDragOver={allowDrop} style={{ width: '200px', maxWidth: '200px' }}>
                  {renderTasks('scheduled')}
                </td>

                <td onDrop={(e) => onDrop(e, 'progress')} onDragOver={allowDrop} style={{ width: '200px', maxWidth: '200px' }}>
                  {renderTasks('progress')}
                </td>

                <td onDrop={(e) => onDrop(e, 'completed')} onDragOver={allowDrop} style={{ width: '200px', maxWidth: '200px' }}>
                  {renderTasks('completed')}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* details */}

      {/* BACKDROP */}
      {show && (
        <div className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50" style={{ zIndex: 1040 }} onClick={() => setShow(false)} />
      )}

      {/* DRAWER */}
      <div
        className={`position-fixed top-0 end-0 h-100 bg-white shadow ${show ? 'translate-show' : 'translate-hide'}`}
        style={{
          width: '1200px',
          zIndex: 1050,
          transition: 'transform 0.3s ease',
          transform: show ? 'translateX(0)' : 'translateX(100%)',
        }}>
        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
          <h5 className="mb-0"> Task Details</h5>
          <button className="btn-close bg-red text-white p-2" onClick={() => setShow(false)} />
        </div>

        {/* BODY */}
        <div className="p-3 overflow-auto" style={{ height: 'calc(100% - 60px)' }}>
          <form>
            <div className="row g-3">
              {/* Task Name */}
              <div className="col-md-12">
                <label className="form-label">Task Name</label>
                <input type="text" className="form-control" placeholder="" value="Ticket No 1 Lead Management" />
              </div>

              {/* task desc */}
              <div className="col-md-12">
                <label className="form-label">Task Description</label>
                <textarea className="form-control" placeholder="Description" rows={3} defaultValue={''} />
              </div>

              {/* Subtitle */}
              <div className="col-md-12">
                <label className="form-label">Add Subtitle</label>
                <textarea className="form-control" placeholder="Description" rows={3} defaultValue={''} />
              </div>

              {/* Attachment */}
              <div className="col-md-3">
                <label className="form-label">Attach file</label>
                <input type="file" className="form-control" placeholder="" />
              </div>

              {/* Created In */}
              <div className="col-md-3">
                <label className="form-label">Created In</label>
                <select className="form-select">
                  <option value="paid">Team Lead</option>
                  <option value="unpaid">Project Manager</option>
                  <option value="pending">BDM</option>
                  <option value="pending">CEO</option>
                </select>
              </div>

              {/* Project Type */}
              <div className="col-md-3">
                <label className="form-label">Project Type </label>
                <select className="form-select">
                  <option>Ecommerence</option>
                  <option>CRM</option>
                  <option>Website</option>
                  <option>APK</option>
                </select>
              </div>

              {/* Status */}
              <div className="col-md-3">
                <label className="form-label">Status</label>
                <select className="form-select">
                  <option>📩 New</option>
                  <option>🛠️ In Progress</option>
                  <option>⏸️ On Hold</option>
                  <option>✅ Completed</option>
                  <option>🚫 Cancel</option>
                </select>
              </div>

              {/* Priority */}
              <div className="col-md-3">
                <label className="form-label">Priority</label>
                <select className="form-select">
                  <option>🔴 Critical</option>
                  <option>🟠 High</option>
                  <option>🟡 Medium</option>
                  <option>🟢 Low</option>
                </select>
              </div>

              {/* Assign */}
              <div className="col-md-3">
                <label className="form-label">Assignee</label>
                <select className="form-select">
                  <option>Vikas Saini</option>
                  <option>Lokesh Yadav</option>
                  <option>Shivangi Panchal</option>
                </select>
              </div>

              {/* Schedule this task for
               */}
              <div className="col-md-3">
                <label className="form-label"> Schedule this task for</label>
                <CustomFlatpickr className="form-control" placeholder="Select Date" options={{ enableTime: false }} />
              </div>

              {/* Estimated time

               */}
              <div className="col-md-3">
                <label className="form-label"> Estimated time</label>
                <select className="form-select">
                  <option>15 min</option>
                  <option>30 min</option>
                  <option>45 min</option>
                  <option>1 hr</option>
                  <option>1.5 hr</option>
                  <option>2 hr</option>
                  <option>2.5 hr</option>
                  <option>3 hr</option>
                  <option>3.5 hr</option>
                  <option>4 hr</option>
                  <option>4.5 hr</option>
                  <option>5 hr</option>
                  <option>5.5 hr</option>
                  <option>6 hr</option>
                  <option>6.5 hr</option>
                  <option>7 hr</option>
                  <option>7.5 hr</option>
                  <option>8 hr</option>
                  <option>8.5 hr</option>
                  <option>9 hr</option>
                  <option>9.5 hr</option>
                  <option>10 hr</option>
                </select>{' '}
              </div>

              {/* Due Date
               */}
              <div className="col-md-3">
                <label className="form-label"> Due Date</label>
                <CustomFlatpickr className="form-control" placeholder="Select Date" options={{ enableTime: false }} />
              </div>
            </div>

            {/* Submit */}
            <button type="submit" className="btn btn-primary w-100 mt-5">
              Update
            </button>
          </form>
        </div>
      </div>
    </>
  )
}

export default KanBan
