'use client'

import React, { useEffect, useState } from 'react'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import ComponentContainerCard from '@/components/ComponentContainerCard'
import ChoicesFormInput from '@/components/form/ChoicesFormInput'
import CustomFlatpickr from '@/components/CustomFlatpickr'
import { useGetProjectQuery } from '@/store/projectApi'
import { useGetCollectionByIdQuery, useGetCollectionQuery, useUpdateCollectionMutation } from '@/store/collectionApi'
import { toast } from 'react-toastify'

const EditCollectionDrawer = ({ item }: any) => {
  const [show, setShow] = useState(false)
  const [formData, setFormData] = useState({
    projectId: '',
    projectName: '',
    quotationNumber: '',
    lpoNumber: '',
    status: 'pending',
    priority: 'medium',
    ownerName: '',
    ownerMobile: '',
    ownerEmail: '',
    ownerAddress: '',
    totalAmount: '',
    firstInstallment: '',
    secondInstallment: '',
    thirdInstallment: '',
    receivedAmount: '',
    pendingAmount: '',
    paymentMethod: 'cash',
    paymentDate: '',
    dueDate: '',
    assignedTo: '',
    progress: '',
    advanceAmount: '',
    additionalCharges: '',
    tax: '',
    gst: '',
    discount: '',
    duration: '',
  })

  const { data: projects = [], isLoading, isError } = useGetProjectQuery()
  const { data: collectionData, isLoading: collectionLoading, isError: collectionError } = useGetCollectionByIdQuery(item._id)
  const [updateCollection, { isLoading: updateLoading }] = useUpdateCollectionMutation()

  // set data

  // set data
  useEffect(() => {
    if (item && projects.length > 0) {
      // FIX: match properly
      const selectedProject = projects.find((project: any) => String(project._id) === String(item.projectId))

      setFormData({
        projectId: selectedProject?._id || item.projectId || '',
        projectName: selectedProject?.name || item.projectName || '',
        quotationNumber: selectedProject?.quotationNumber || item.quotationNumber || '',

        lpoNumber: selectedProject?.lpoNumber || item.lpoNumber || '',

        status: item.status || 'pending',
        priority: item.priority || 'medium',

        ownerName: item.ownerName || selectedProject?.ownerName || '',

        ownerMobile: item.ownerMobile || selectedProject?.ownerMobile || '',

        ownerEmail: item.ownerEmail || selectedProject?.ownerEmail || '',

        ownerAddress: item.ownerAddress || selectedProject?.ownerAddress || '',

        duration: item.duration || selectedProject?.duration || '',

        advanceAmount: item.advanceAmount || '',
        additionalCharges: item.additionalCharges || '',
        tax: item.tax || '',
        gst: item.gst || '',
        discount: item.discount || '',

        totalAmount: item.totalAmount || '',
        firstInstallment: item.firstInstallment || '',
        secondInstallment: item.secondInstallment || '',
        thirdInstallment: item.thirdInstallment || '',

        receivedAmount: item.receivedAmount || '',
        pendingAmount: item.pendingAmount || '',

        paymentMethod: item.paymentMethod || 'cash',

        paymentDate: item.paymentDate || '',
        dueDate: item.dueDate || '',

        assignedTo: Array.isArray(item.assignedTo) ? item.assignedTo.join(', ') : item.assignedTo || '',

        progress: item.progress || selectedProject?.progress || '',
      })
    }
  }, [item, projects])

  // onsubmit

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    try {
      await updateCollection({
        id: item._id,
        data: formData as any,
      }).unwrap()
      toast.success('Collection updated successfully')
      setShow(false)
    } catch (error) {
      toast.error('Something went wrong')
    }
  }

  return (
    <>
      {/* BUTTON */}
      <button className="btn btn-soft-primary btn-sm" onClick={() => setShow(true)}>
        <IconifyIcon icon="solar:pen-2-broken" className="align-middle fs-18" />
      </button>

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
          <h5 className="mb-0">Edit Collection</h5>
          <button className="btn-close bg-red text-white p-2" onClick={() => setShow(false)} />
        </div>

        {/* BODY */}
        <div className="p-3 overflow-auto" style={{ height: 'calc(100% - 60px)' }}>
          <form onSubmit={handleSubmit}>
            {/* Project Name */}
            <div className="mb-3">
              <label className="form-label">Project Name</label>

              <select
                className="form-select"
                value={String(formData.projectId || '')}
                onChange={(e) => {
                  const selectedProject = projects.find((item: any) => String(item._id) === String(e.target.value))

                  setFormData({
                    ...formData,
                    projectId: selectedProject?._id || '',
                    projectName: selectedProject?.name || '',
                    quotationNumber: selectedProject?.quotationNumber || '',

                    lpoNumber: selectedProject?.lpoNumber || '',

                    ownerName: selectedProject?.ownerName || '',

                    ownerMobile: selectedProject?.ownerMobile || '',

                    ownerEmail: selectedProject?.ownerEmail || '',

                    ownerAddress: selectedProject?.ownerAddress || '',

                    duration: selectedProject?.duration || '',

                    progress: selectedProject?.progress || '',

                    assignedTo: Array.isArray(selectedProject?.assignedMembers) ? selectedProject.assignedMembers.join(', ') : '',
                  })
                }}>
                <option value="">Select Project</option>

                {projects?.map((project: any) => (
                  <option key={project._id} value={project._id}>
                    {project.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="row g-3">
              {/* Quatation Number */}
              <div className="col-md-6">
                <label className="form-label">Quatation Number</label>
                <input type="text" className="form-control" value={formData.quotationNumber} disabled />
              </div>
              {/* LPO Number */}
              <div className="col-md-6">
                <label className="form-label">LPO Number</label>
                <input type="text" className="form-control" value={formData.lpoNumber} disabled />
              </div>
              {/* Status */}
              <div className="col-md-6">
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status: e.target.value,
                    })
                  }>
                  <option value="">Select Status</option>
                  <option value="paid">💰 Paid</option>
                  <option value="unpaid">❌ Unpaid</option>
                  <option value="pending">⏳ Pending</option>
                </select>
              </div>

              {/* Priority */}
              <div className="col-md-6">
                <label className="form-label">Priority</label>
                <select
                  className="form-select"
                  value={formData.priority}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      priority: e.target.value,
                    })
                  }>
                  <option value="">Select Priority</option>
                  <option value="critical">🔴 Critical</option>
                  <option value="high">🟠 High</option>
                  <option value="medium">🟡 Medium</option>
                  <option value="low">🟢 Low</option>
                </select>
              </div>

              {/* Owner Name */}
              <div className="col-md-6">
                <label className="form-label">Owner Name</label>
                <input type="text" className="form-control" value={formData.ownerName} disabled />
              </div>

              {/* Owner Mobile */}
              <div className="col-md-6">
                <label className="form-label">Mobile No.</label>
                <input type="text" className="form-control" value={formData.ownerMobile} disabled />
              </div>

              {/* Owner Mail */}
              <div className="col-md-6">
                <label className="form-label">Email Address</label>
                <input type="email" className="form-control" value={formData.ownerEmail} disabled />
              </div>
              {/* Owner address */}
              <div className="col-md-6">
                <label className="form-label">Owner Address</label>
                <input type="text" className="form-control" value={formData.ownerAddress || '--'} disabled />
              </div>
              {/* assign */}
              <div className="col-md-12">
                <label className="form-label">Assign</label>
                <input type="text" className="form-control" value={formData.assignedTo} disabled />
              </div>

              {/* Payment */}
              <div className="col-md-12">
                <h4 className=" border-bottom border-gray-300 p-2">Payment Details</h4>
              </div>

              {/* Payment Date*/}
              <div className="col-md-4">
                <label className="form-label">Payment Date</label>

                <CustomFlatpickr
                  className="form-control"
                  placeholder="Select Date"
                  options={{ enableTime: false }}
                  value={formData.paymentDate}
                  onChange={(_, dateStr) =>
                    setFormData({
                      ...formData,
                      paymentDate: dateStr,
                    })
                  }
                />
              </div>

              {/* Project Total Amount */}
              <div className="col-md-4">
                <label className="form-label">Project Total Amount</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter Amount"
                  value={formData.totalAmount}
                  onChange={(e) => setFormData({ ...formData, totalAmount: e.target.value })}
                />
              </div>

              {/* Project Duration */}
              <div className="col-md-4">
                <label className="form-label">Project Duration</label>
                <input type="text" className="form-control" value={formData.duration || '--'} disabled />
              </div>

              {/* advance amount */}
              <div className="col-md-3">
                <label className="form-label">Advance Amount (30%) </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder=""
                  value={formData.advanceAmount}
                  onChange={(e) => setFormData({ ...formData, advanceAmount: e.target.value })}
                />
              </div>

              {/* installment amount */}
              <div className="col-md-3">
                <label className="form-label">1st Installment Amount (40%)</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder=""
                  value={formData.firstInstallment}
                  onChange={(e) => setFormData({ ...formData, firstInstallment: e.target.value })}
                />
              </div>

              {/* installment amount */}
              <div className="col-md-3">
                <label className="form-label">2nd Installment Amount (20%)</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder=""
                  value={formData.secondInstallment}
                  onChange={(e) => setFormData({ ...formData, secondInstallment: e.target.value })}
                />
              </div>

              {/* installment amount */}
              <div className="col-md-3">
                <label className="form-label">3rd Installment Amount (10%)</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder=""
                  value={formData.thirdInstallment}
                  onChange={(e) => setFormData({ ...formData, thirdInstallment: e.target.value })}
                />
              </div>

              {/* additional amount */}
              <div className="col-md-3">
                <label className="form-label">Additional Charges (domain,hosting,etc)</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder=""
                  value={formData.additionalCharges}
                  onChange={(e) => setFormData({ ...formData, additionalCharges: e.target.value })}
                />
              </div>

              {/* Tax amount */}
              <div className="col-md-3">
                <label className="form-label">Tax</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder=""
                  value={formData.tax}
                  onChange={(e) => setFormData({ ...formData, tax: e.target.value })}
                />
              </div>

              {/* GST amount */}
              <div className="col-md-3">
                <label className="form-label">GST </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder=""
                  value={formData.gst}
                  onChange={(e) => setFormData({ ...formData, gst: e.target.value })}
                />
              </div>

              {/* Discount amount */}
              <div className="col-md-3">
                <label className="form-label">Discount </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder=""
                  value={formData.discount}
                  onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                />
              </div>

              {/* subtotal Amount */}
              <div className="col-md-4">
                <label className="form-label">Subtotal Amount</label>

                <input
                  type="text"
                  className="form-control"
                  disabled
                  value={
                    Number(formData.totalAmount || 0) +
                    (Number(formData.additionalCharges || 0) +
                      Number(formData.tax || 0) +
                      Number(formData.gst || 0) -
                      Number(formData.discount || 0)) -
                    (Number(formData.advanceAmount || 0) +
                      Number(formData.firstInstallment || 0) +
                      Number(formData.secondInstallment || 0) +
                      Number(formData.thirdInstallment || 0))
                  }
                />
              </div>

              {/* Project Received Amount */}
              <div className="col-md-4">
                <label className="form-label">Project Received Amount</label>

                <input
                  type="text"
                  className="form-control"
                  disabled
                  value={
                    Number(formData.advanceAmount || 0) +
                    Number(formData.firstInstallment || 0) +
                    Number(formData.secondInstallment || 0) +
                    Number(formData.thirdInstallment || 0) +
                    Number(formData.additionalCharges || 0) +
                    Number(formData.tax || 0) +
                    Number(formData.gst || 0) -
                    Number(formData.discount || 0)
                  }
                />
              </div>

              {/* Project Pending Amount */}
              <div className="col-md-4">
                <label className="form-label">Project Pending Amount</label>

                <input
                  type="text"
                  className="form-control"
                  disabled
                  value={
                    Number(formData.totalAmount || 0) +
                    (Number(formData.additionalCharges || 0) +
                      Number(formData.tax || 0) +
                      Number(formData.gst || 0) -
                      Number(formData.discount || 0)) -
                    (Number(formData.advanceAmount || 0) +
                      Number(formData.firstInstallment || 0) +
                      Number(formData.secondInstallment || 0) +
                      Number(formData.thirdInstallment || 0)) -
                    (Number(formData.advanceAmount || 0) +
                      Number(formData.firstInstallment || 0) +
                      Number(formData.secondInstallment || 0) +
                      Number(formData.thirdInstallment || 0) +
                      Number(formData.additionalCharges || 0) +
                      Number(formData.tax || 0) +
                      Number(formData.gst || 0) -
                      Number(formData.discount || 0))
                  }
                />
              </div>

              {/*Payment Method */}
              <div className="col-md-4">
                <label className="form-label">Payment Method</label>

                <select
                  className="form-select"
                  value={formData.paymentMethod || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      paymentMethod: e.target.value,
                    })
                  }>
                  <option value="">Select Payment Method</option>

                  <optgroup label="Offline">
                    <option value="cash">💵 Cash</option>

                    <option value="cheque">🧾 Cheque</option>

                    <option value="dd">🏦 Demand Draft</option>
                  </optgroup>

                  <optgroup label="Banking">
                    <option value="bank_transfer">🏦 Bank Transfer (NEFT/RTGS/IMPS)</option>

                    <option value="card">💳 Credit / Debit Card</option>
                  </optgroup>

                  <optgroup label="Digital Payments">
                    <option value="upi">📲 UPI (All Apps)</option>

                    <option value="gpay">🟢 Google Pay</option>

                    <option value="phonepe">🟣 PhonePe</option>

                    <option value="paytm">🔵 Paytm</option>

                    <option value="wallet">👛 Wallet</option>
                  </optgroup>
                </select>
              </div>

              {/*Progress */}
              <div className="col-md-4">
                <label className="form-label">Progress</label>
                <input type="text" className="form-control" placeholder="Enter Progress" value={formData.progress} disabled />
              </div>

              {/* due Date*/}
              <div className="col-md-4">
                <label className="form-label">Due Date</label>

                <CustomFlatpickr
                  className="form-control"
                  placeholder="Select Date"
                  options={{ enableTime: false }}
                  value={formData.dueDate}
                  onChange={(_, dateStr) =>
                    setFormData({
                      ...formData,
                      dueDate: dateStr,
                    })
                  }
                />
              </div>
            </div>

            {/* Submit */}
            <button type="submit" className="btn btn-primary w-100 mt-4 mb-4">
              Update Collection
            </button>
          </form>
        </div>
      </div>
    </>
  )
}

export default EditCollectionDrawer
