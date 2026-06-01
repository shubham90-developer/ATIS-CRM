'use client'

import Image from 'next/image'
import React, { useEffect, useMemo, useState } from 'react'
import userImg from '@/assets/images/users/avatar-1.jpg'
import { useGetWorkQuery } from '@/store/myWrokApi'
import { useParams } from 'next/navigation'

// @ts-ignore
import 'react-quill/dist/quill.snow.css'
import dynamic from 'next/dynamic'
import { Col, Row } from 'react-bootstrap'
import Link from 'next/link'

const ReactQuill = dynamic(() => import('react-quill'), {
  ssr: false,
})

type Status = 'new' | 'scheduled' | 'progress' | 'completed'
const KanBan = () => {
  const params = useParams<{ id: string }>()
  const id = Array.isArray(params?.id) ? params.id[0] : params?.id

  const { data: taskData = [], isLoading, isError } = useGetWorkQuery()

  const [show, setShow] = useState(false)
  const [selectedTask, setSelectedTask] = useState<any>(null)
  const [tasks, setTasks] = useState<any[]>([])

  // find selected project/task group
  const taskFilterData = useMemo(() => {
    if (!id || !Array.isArray(taskData)) return null
    return taskData.find((task: any) => task._id === id)
  }, [taskData, id])

  // set tasks safely
  useEffect(() => {
    if (Array.isArray(taskFilterData)) {
      setTasks(taskFilterData)
    } else if (taskFilterData?.tasks) {
      setTasks(taskFilterData.tasks)
    } else if (taskFilterData) {
      setTasks([taskFilterData])
    } else {
      setTasks([])
    }
  }, [taskFilterData])

  if (isError) return <div>Failed to load</div>
  if (isLoading) return <div>Loading...</div>

  // format date safely
  const formatDate = (dateValue: any) => {
    if (!dateValue) return '--'

    try {
      const date = new Date(dateValue)

      if (isNaN(date.getTime())) return '--'

      return date.toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    } catch {
      return '--'
    }
  }

  const getBg = (status: Status) => {
    switch (status) {
      case 'new':
        return 'bg-soft-info'
      case 'scheduled':
        return 'bg-soft-primary'
      case 'progress':
        return 'bg-soft-warning'
      case 'completed':
        return 'bg-soft-success'
      default:
        return 'bg-secondary'
    }
  }

  const onDragStart = (e: any, id: string) => {
    e.dataTransfer.setData('taskId', id)
  }

  const onDrop = (e: any, status: Status) => {
    e.preventDefault()

    const id = e.dataTransfer.getData('taskId')

    setTasks((prev) => prev.map((task) => (task._id === id ? { ...task, status } : task)))
  }

  const allowDrop = (e: any) => {
    e.preventDefault()
  }

  const openTask = (task: any) => {
    setSelectedTask(task)
    setShow(true)
  }

  const renderTasks = (status: Status) =>
    (tasks || [])
      .filter((task: any) => task?.status === status)
      .map((task: any) => (
        <div key={task?._id} onClick={() => openTask(task)} className="mb-3 text-dark">
          {/* CARD */}
          <div
            draggable
            onDragStart={(e) => onDragStart(e, task?._id)}
            className={`position-relative cursor-pointer ${getBg(status)} text-white rounded-3 shadow-sm p-3`}
            style={{
              transition: '0.2s ease',
              border: '1px solid rgba(255,255,255,0.1)',
            }}>
            {/* TOP */}
            <div className="d-flex align-items-start gap-2">
              {/* USER */}
              <div
                className="rounded-circle overflow-hidden bg-light flex-shrink-0"
                style={{
                  width: '38px',
                  height: '38px',
                }}>
                <Image src={userImg} alt="user" width={38} height={38} className="object-fit-cover" />
              </div>

              {/* CONTENT */}
              <div className="flex-grow-1 overflow-hidden">
                {/* TITLE */}
                <h6
                  className="mb-1 text-dark fw-semibold"
                  style={{
                    fontSize: '14px',
                    lineHeight: '20px',
                    wordBreak: 'break-word',
                  }}>
                  {task?.title ? (task.title.length > 20 ? `${task.title.slice(0, 20)}...` : task.title) : '--'}
                </h6>

                {/* DATE */}
                <p
                  className="mb-0 opacity-75 text-dark"
                  style={{
                    fontSize: '12px',
                  }}>
                  🕛 {formatDate(task?.scheduledFor)}
                </p>
              </div>
            </div>

            {/* BOTTOM */}
            <div className="d-flex align-items-center text-dark justify-content-between mt-2">
              {/* ASSIGNEE */}
              <div
                className="text-truncate"
                style={{
                  maxWidth: '120px',
                  fontSize: '12px',
                }}>
                👤 {task?.assignee ? (task.assignee.length > 10 ? `${task.assignee.slice(0, 20)}...` : task.assignee) : '--'}
              </div>

              {/* TIME */}
              <span
                className="px-2 py-1 rounded-pill bg-white text-dark fw-medium"
                style={{
                  fontSize: '11px',
                  whiteSpace: 'nowrap',
                }}>
                ⏱ {task?.estimatedTime || '--'}
              </span>
            </div>
          </div>
        </div>
      ))

  return (
    <>
      <section className="mt-2">
        <div className="table-responsive">
          <table
            className="table table-bordered table-hover"
            style={{
              tableLayout: 'fixed',
              width: '100%',
            }}>
            <thead className="bg-light-subtle">
              <tr>
                <th style={{ width: '25%' }}>✉️ New ({tasks.filter((t) => t.status === 'new').length})</th>

                <th style={{ width: '25%' }}>📅 Scheduled ({tasks.filter((t) => t.status === 'scheduled').length})</th>

                <th style={{ width: '25%' }}>🛠️ Progress ({tasks.filter((t) => t.status === 'progress').length})</th>

                <th style={{ width: '25%' }}>✅ Completed ({tasks.filter((t) => t.status === 'completed').length})</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td style={{ verticalAlign: 'top', minHeight: '500px' }} onDrop={(e) => onDrop(e, 'new')} onDragOver={allowDrop}>
                  {renderTasks('new')}
                </td>

                <td style={{ verticalAlign: 'top', minHeight: '500px' }} onDrop={(e) => onDrop(e, 'scheduled')} onDragOver={allowDrop}>
                  {renderTasks('scheduled')}
                </td>

                <td style={{ verticalAlign: 'top', minHeight: '500px' }} onDrop={(e) => onDrop(e, 'progress')} onDragOver={allowDrop}>
                  {renderTasks('progress')}
                </td>

                <td style={{ verticalAlign: 'top', minHeight: '500px' }} onDrop={(e) => onDrop(e, 'completed')} onDragOver={allowDrop}>
                  {renderTasks('completed')}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* BACKDROP */}
      {show && (
        <div className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50" style={{ zIndex: 1040 }} onClick={() => setShow(false)} />
      )}

      {/* DRAWER */}
      <div
        className="position-fixed top-0 end-0 h-100 bg-white shadow"
        style={{
          width: '1200px',
          zIndex: 1050,
          transition: 'transform 0.3s ease',
          transform: show ? 'translateX(0)' : 'translateX(100%)',
        }}>
        <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
          <h5 className="mb-0">Task Details</h5>
          <button className="btn-close" onClick={() => setShow(false)} />
        </div>

        <div className="p-3">
          <div className="mb-3">
            <label>Project Name</label>
            <input className="form-control" value={selectedTask?.projectName || ''} readOnly />
          </div>
          <div className="mb-3">
            <label>Task Name</label>
            <input className="form-control" value={selectedTask?.title || ''} readOnly />
          </div>
          <div className="mb-3">
            <label>Description</label>

            <div className="quill-wrapper">
              <ReactQuill
                theme="snow"
                value={selectedTask?.description || ''}
                onChange={(value) => {
                  setSelectedTask((prev: any) => ({
                    ...(prev || {}),
                    description: value,
                  }))
                }}
              />
            </div>
          </div>

          <div className="mb-3">
            <label>Subtitle</label>
            <textarea className="form-control" rows={4} value={selectedTask?.subtitle || ''} readOnly />
          </div>

          <Row>
            <Col lg={3}>
              <div className="mb-3">
                <label>Attachment</label>
                <Link href={selectedTask?.attachment || ''} target="_blank" rel="noopener noreferrer">
                  <Image src={selectedTask?.attachment || ''} width={100} height={100} className="img-fluid" alt="attachment" />
                </Link>
              </div>
            </Col>
            <Col lg={3}>
              <div className="mb-3">
                <label>Schedule Task</label>
                <input className="form-control" value={formatDate(selectedTask?.scheduledFor)} disabled />
              </div>
            </Col>
            <Col lg={3}>
              <div className="mb-3">
                <label>Due Date</label>
                <input className="form-control" value={formatDate(selectedTask?.dueDate)} disabled />
              </div>
            </Col>
            <Col lg={3}>
              <div className="mb-3">
                <label>Estimated Time</label>
                <input className="form-control" value={selectedTask?.estimatedTime || ''} disabled />
              </div>
            </Col>
          </Row>
        </div>
      </div>
    </>
  )
}

export default KanBan
