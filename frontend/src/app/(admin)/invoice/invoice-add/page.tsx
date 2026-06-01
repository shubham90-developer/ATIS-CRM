'use client'

import { Alert, Card, CardBody, Col, Row } from 'react-bootstrap'

import CustomFlatpickr from '@/components/CustomFlatpickr'

import PageTItle from '@/components/PageTItle'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { useGetCollectionQuery } from '@/store/collectionApi'
import { useCreateInvoiceMutation } from '@/store/invoiceApi'
import { useState } from 'react'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'

const InvoiceAddPage = () => {
  const router = useRouter()
  const [formData, setFormData] = useState({
    projectId: '',
    invoiceNumber: '',
    quotationNumber: '',
    totalAmount: '',
    issueDate: '',
    dueDate: '',
    status: '',
    paymentMethod: '',
    issuedFrom: {
      name: '',
      email: '',
      address: '',
      phone: '',
    },
    ownerName: '',
    ownerMobile: '',
    ownerEmail: '',
    ownerAddress: '',
    advanceAmount: '',
    additionalCharges: '',
    tax: '',
    gst: '',
    discount: '',
    pendingAmount: '',
    receivedAmount: '',
    paymentDate: '',
    firstInstallment: '',
    secondInstallment: '',
    thirdInstallment: '',
    assignedTo: '',
    progress: '',
    duration: '',
  })

  const { data: collectionData, isLoading, isError } = useGetCollectionQuery()

  console.log('COLLECTION DATA', collectionData)
  const [createInvoice] = useCreateInvoiceMutation()

  // handle change

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  // handle nested object change
  const handleIssuedFromChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      issuedFrom: {
        ...prev.issuedFrom,
        [name]: value,
      },
    }))
  }

  // handlesubmit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await createInvoice(formData as any).unwrap()
      toast.success('Invoice created successfully')
      router.push('/invoice/invoice-list')
    } catch (error) {
      toast.error('Something went wrong')
    }
  }

  if (isLoading) {
    return <h1>Loading...</h1>
  }
  if (isError) {
    return <h1>Error...</h1>
  }
  return (
    <>
      <PageTItle title="INVOICES CREATE" />

      <Row className="justify-content-center">
        <Col lg={10}>
          <Card>
            <CardBody>
              <form onSubmit={handleSubmit}>
                <Row className="justify-content-between mb-4">
                  <Col lg={5}>
                    <div className="mb-3">
                      <label className="form-label">Select Project</label>

                      <select
                        className="form-select"
                        value={formData.projectId}
                        onChange={(e) => {
                          const selectedProject = collectionData?.find((project: any) => project._id === e.target.value)

                          setFormData((prev) => ({
                            ...prev,

                            projectId: selectedProject?._id || '',
                            projectName: selectedProject?.projectName || '',

                            quotationNumber: selectedProject?.quotationNumber || '',

                            lpoNumber: selectedProject?.lpoNumber || '',

                            ownerName: selectedProject?.ownerName || '',

                            ownerMobile: selectedProject?.ownerMobile || '',

                            ownerEmail: selectedProject?.ownerEmail || '',
                            advanceAmount: selectedProject?.advanceAmount || '',
                            firstInstallment: selectedProject?.firstInstallment || '',
                            secondInstallment: selectedProject?.secondInstallment || '',
                            thirdInstallment: selectedProject?.thirdInstallment || '',
                            discount: selectedProject?.discount || '',
                            gst: selectedProject?.gst || '',
                            tax: selectedProject?.tax || '',
                            additionalCharges: selectedProject?.additionalCharges || '',

                            ownerAddress: selectedProject?.ownerAddress || '',
                            totalAmount: selectedProject?.totalAmount || '',
                            paymentMethod: selectedProject?.paymentMethod || '',
                          }))
                        }}>
                        <option value="">Select Project</option>

                        {collectionData?.map((project: any) => (
                          <option key={project._id} value={project._id}>
                            {project.projectName}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="mb-3">
                      <label className="form-label">QT No / LPO No</label>

                      <input type="text" className="form-control" value={formData.quotationNumber} disabled />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Total Amount</label>

                      <input type="number" className="form-control" name="totalAmount" value={formData.totalAmount} disabled />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Status</label>

                      <select name="status" className="form-select" value={formData.status} onChange={handleChange}>
                        <option value="">Select Status</option>
                        <option value="paid">💰 Paid</option>
                        <option value="pending">⏳ Pending</option>
                        <option value="cancel">❌ Cancel</option>
                      </select>
                    </div>
                  </Col>

                  <Col lg={5}>
                    <div className="mb-3">
                      <label className="form-label">Invoice Number</label>

                      <input type="text" className="form-control" name="invoiceNumber" value={formData.invoiceNumber} onChange={handleChange} />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Issue Date</label>

                      <CustomFlatpickr
                        className="form-control"
                        placeholder="Select Date"
                        options={{ enableTime: false }}
                        value={formData.issueDate}
                        onChange={(_, dateStr) =>
                          setFormData({
                            ...formData,
                            issueDate: dateStr,
                          })
                        }
                      />
                    </div>

                    <div className="mb-3">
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

                    <div className="mb-3">
                      <label className="form-label">Payment Method</label>
                      <input type="text" className="form-control" name="" value={formData.paymentMethod} disabled />
                    </div>
                  </Col>
                </Row>
                <hr />

                <Row className="justify-content-between mb-4">
                  <Col lg={5}>
                    {/* sender from */}
                    <h4 className="mb-3">Sender From</h4>
                    <div>
                      <div className="mb-3">
                        <label className="form-label">Sender Name</label>

                        <input type="text" className="form-control" name="name" value={formData.issuedFrom.name} onChange={handleIssuedFromChange} />
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Sender Address</label>
                        <textarea
                          className="form-control"
                          rows={3}
                          name="address"
                          value={formData.issuedFrom.address}
                          onChange={handleIssuedFromChange}
                        />{' '}
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Sender Phone</label>
                        <input
                          type="text"
                          className="form-control"
                          name="phone"
                          value={formData.issuedFrom.phone}
                          onChange={handleIssuedFromChange}
                        />{' '}
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Sender Email</label>
                        <input
                          type="text"
                          className="form-control"
                          name="email"
                          value={formData.issuedFrom.email}
                          onChange={handleIssuedFromChange}
                        />{' '}
                      </div>
                    </div>
                  </Col>
                  <Col lg={5}>
                    {/* sender to */}
                    <h4 className="mb-3">Sender To</h4>
                    <div>
                      <div className="mb-3">
                        <label className="form-label">Sender Name</label>

                        <input type="text" className="form-control" value={formData.ownerName} disabled />
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Sender Address</label>

                        <textarea className="form-control" rows={3} value={formData.ownerAddress} disabled />
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Sender Phone</label>

                        <input type="text" className="form-control" value={formData.ownerMobile} disabled />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Sender Email</label>

                        <input type="text" className="form-control" value={formData.ownerEmail} disabled />
                      </div>
                    </div>
                  </Col>
                </Row>

                <Row className="mb-2">
                  <Col lg={12}>
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Advance Amount</th>
                          <th>1st Amount</th>
                          <th>2nd Amount</th>
                          <th>3rd Amount</th>
                        </tr>
                      </thead>

                      <tbody>
                        <tr>
                          <td>
                            <input type="text" className="form-control" value={formData.advanceAmount} disabled />
                          </td>

                          <td>
                            <input type="number" className="form-control" value={formData.firstInstallment} disabled />
                          </td>

                          <td>
                            <input type="number" className="form-control" value={formData.secondInstallment} disabled />
                          </td>

                          <td>
                            <input type="number" className="form-control" value={formData.thirdInstallment} disabled />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </Col>
                </Row>

                <Row className="justify-content-end">
                  <Col lg={4}>
                    {/* Additional Charges (domain,hosting,etc)*/}
                    <label htmlFor="sub-total" className="form-label text-dark">
                      Additional Charges (domain,hosting,etc) :
                    </label>

                    <div className="input-group mb-3">
                      <span className="input-group-text fs-20 bg-light text-dark">
                        <IconifyIcon icon="bx:rupee" />
                      </span>

                      <input type="text" id="sub-total" className="form-control" value={formData.additionalCharges} disabled />
                    </div>

                    {/* Estimated Tax */}
                    <label htmlFor="estimated-tax" className="form-label text-dark">
                      Estimated Tax :
                    </label>

                    <div className="input-group mb-3">
                      <span className="input-group-text fs-20 bg-light text-dark">
                        <IconifyIcon icon="bx:rupee" />
                      </span>

                      <input type="number" id="estimated-tax" className="form-control" value={formData.tax} disabled />
                    </div>

                    {/* GST */}
                    <label htmlFor="gst" className="form-label text-dark">
                      GST (18%) :
                    </label>

                    <div className="input-group mb-3">
                      <span className="input-group-text fs-20 bg-light text-dark">
                        <IconifyIcon icon="bx:rupee" />
                      </span>

                      <input type="number" id="gst" className="form-control" value={formData.gst} disabled />
                    </div>

                    {/* Discount */}
                    <label htmlFor="discount-price" className="form-label text-dark">
                      Discount :
                    </label>

                    <div className="input-group mb-3">
                      <span className="input-group-text fs-20 bg-light text-dark">
                        <IconifyIcon icon="bx:rupee" />
                      </span>

                      <input type="number" id="discount-price" className="form-control" value={formData.discount} disabled />
                    </div>

                    {/* Grand Total */}
                    <div className="border-top">
                      <label htmlFor="grand-total" className="form-label text-dark pt-3">
                        Grand Amount :
                      </label>

                      <div className="input-group mb-3">
                        <span className="input-group-text fs-20 bg-light text-dark">
                          <IconifyIcon icon="bx:rupee" />
                        </span>

                        <input
                          type="text"
                          id="grand-total"
                          className="form-control"
                          value={
                            (Number(formData.advanceAmount) || 0) +
                            (Number(formData.firstInstallment) || 0) +
                            (Number(formData.secondInstallment) || 0) +
                            (Number(formData.thirdInstallment) || 0) +
                            (Number(formData.additionalCharges) || 0) +
                            (Number(formData.tax) || 0) +
                            (Number(formData.gst) || 0) -
                            (Number(formData.discount) || 0)
                          }
                          disabled
                        />
                      </div>
                    </div>
                  </Col>
                </Row>

                <div className="text-end">
                  <button type="submit" className="btn btn-primary">
                    Create Invoice
                  </button>
                </div>
              </form>

              <Row className="mt-4">
                <Col lg={12}>
                  <Alert className="alert-danger alert-icon p-2" role="alert">
                    <div className="d-flex align-items-center">
                      <div className="avatar-sm rounded bg-danger d-flex justify-content-center align-items-center fs-18 me-2">
                        <IconifyIcon icon="bx-info-circle" className="text-white" />
                      </div>

                      <div className="flex-grow-1">All accounts are to be paid within 7 days from receipt of invoice.</div>
                    </div>
                  </Alert>
                </Col>
              </Row>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </>
  )
}

export default InvoiceAddPage
