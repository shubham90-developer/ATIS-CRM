'use client'

import Image from 'next/image'
import logoDark from '@/assets/images/logo.webp'
import checkImg from '@/assets/images/check-2.png'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { Alert, Card, CardBody, CardTitle, Col, Row } from 'react-bootstrap'
import PageTItle from '@/components/PageTItle'
import { useParams } from 'next/navigation'
import { useGetInvoiceByIdQuery } from '@/store/invoiceApi'
import { useGetCollectionQuery } from '@/store/collectionApi'

const ProductData = ({ products }: any) => {
  return (
    <Row>
      <Col xs={12}>
        <div className="table-responsive table-borderless text-nowrap table-centered">
          <table className="table mb-0">
            <thead className="bg-light bg-opacity-50">
              <tr>
                <th className="border-0 py-2">Advance Amount</th>
                <th className="border-0 py-2">1st Amount</th>
                <th className="border-0 py-2">2nd Amount</th>
                <th className="border-0 py-2">3rd Amount</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>{products?.advanceAmount || 0}</td>
                <td>{products?.firstAmount || 0}</td>
                <td>{products?.secondAmount || 0}</td>
                <td>{products?.thirdAmount || 0}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Col>
    </Row>
  )
}

const InvoiceDetails = () => {
  const params = useParams()

  const invoiceId = params?.id as string

  const { data: invoiceData, isLoading: invoiceLoading } = useGetInvoiceByIdQuery(invoiceId, {
    skip: !invoiceId,
  })

  const { data: collectionData = [] } = useGetCollectionQuery()

  const invoice = collectionData.find((p: any) => p._id === invoiceData?.projectId)

  console.log(invoice)

  if (invoiceLoading) {
    return <div>Loading...</div>
  }

  return (
    <>
      <PageTItle title="INVOICE DETAILS" />

      <Row className="justify-content-center">
        <Col lg={8}>
          <Card>
            <CardBody>
              <div className="clearfix pb-3 bg-info-subtle p-lg-3 p-2 m-n2 rounded position-relative">
                <div className="float-sm-start">
                  <div className="auth-logo">
                    <Image className="logo-dark me-1" src={logoDark} alt="logo-dark" height={100} />
                  </div>

                  <div className="mt-1">
                    <h4>{invoiceData?.issuedFrom?.name}</h4>

                    <address className="mt-1 mb-2">
                      {invoiceData?.issuedFrom?.address?.match(/.{1,60}/g)?.map((line: string, index: number) => (
                        <span key={index}>
                          {line}
                          <br />
                        </span>
                      ))}
                    </address>
                  </div>
                </div>

                <div className="float-sm-end">
                  <div className="table-responsive">
                    <table className="table table-borderless mb-0">
                      <tbody>
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0 text-dark fw-semibold">Invoice :</p>
                          </td>

                          <td className="text-end text-dark fw-semibold px-0 py-1">{invoiceData?.invoiceNumber}</td>
                        </tr>

                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0">Issue Date:</p>
                          </td>

                          <td className="text-end text-dark fw-medium px-0 py-1">{invoiceData?.issueDate}</td>
                        </tr>

                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0">Due Date :</p>
                          </td>

                          <td className="text-end text-dark fw-medium px-0 py-1">{invoiceData?.dueDate}</td>
                        </tr>

                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0">Amount :</p>
                          </td>

                          <td className="text-end text-dark fw-medium px-0 py-1">Rs.{invoiceData?.totalAmount || 0}</td>
                        </tr>

                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0">Status :</p>
                          </td>

                          <td className="text-end px-0 py-1">
                            <span
                              className={`badge px-2 py-1 fs-13 text-white ${
                                invoiceData?.status === 'paid'
                                  ? 'bg-success'
                                  : invoiceData?.status === 'pending'
                                    ? 'bg-warning'
                                    : invoiceData?.status === 'cancel'
                                      ? 'bg-danger'
                                      : 'bg-secondary'
                              }`}>
                              {invoiceData?.status}
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="position-absolute top-100 start-50 translate-middle">
                  <Image src={checkImg} alt="check-2" className="img-fluid" />
                </div>
              </div>

              <div className="clearfix pb-3 mt-4">
                <div className="float-sm-start">
                  <div>
                    <CardTitle as={'h4'}>Issue From :</CardTitle>

                    <div className="mt-3">
                      <h4>{invoiceData?.issuedFrom?.name}</h4>

                      <address className="mt-1 mb-2">
                        {invoiceData?.issuedFrom?.address?.match(/.{1,55}/g)?.map((line: string, index: number) => (
                          <span key={index}>
                            {line}
                            <br />
                          </span>
                        ))}
                      </address>

                      <p className="mb-2">
                        <span className="text-decoration-underline">Phone :</span> {invoiceData?.issuedFrom?.phone}
                      </p>

                      <p className="mb-2">
                        <span className="text-decoration-underline">Email :</span> {invoiceData?.issuedFrom?.email}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="float-sm-end">
                  <div>
                    <CardTitle as={'h4'}>Issue For :</CardTitle>

                    <div className="mt-3">
                      <h4>{invoice?.ownerName}</h4>

                      <p className="mb-2">
                        {invoice?.ownerAddress?.match(/.{1,40}/g)?.map((line: string, index: number) => (
                          <span key={index}>
                            {line}
                            <br />
                          </span>
                        ))}
                      </p>

                      <p className="mb-2">
                        <span className="text-decoration-underline">Phone :</span> {invoice?.ownerMobile}
                      </p>

                      <p className="mb-2">
                        <span className="text-decoration-underline">Email :</span> {invoice?.ownerEmail}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <ProductData products={invoice} />

              <Row className="justify-content-end">
                <Col lg={5} xs={6}>
                  <div className="table-responsive">
                    <table className="table table-borderless mb-0">
                      <tbody>
                        <tr>
                          <td className="text-end p-0 pe-5 py-2">
                            <p className="mb-0">Additional Charges :</p>
                          </td>

                          <td className="text-end text-dark fw-medium py-2">{invoice?.additionalCharges || '--'}</td>
                        </tr>

                        <tr>
                          <td className="text-end p-0 pe-5 py-2">
                            <p className="mb-0">Estimated Tax :</p>
                          </td>

                          <td className="text-end text-dark fw-medium py-2">{invoice?.tax || '--'}</td>
                        </tr>

                        <tr>
                          <td className="text-end p-0 pe-5 py-2">
                            <p className="mb-0">GST (18%) :</p>
                          </td>

                          <td className="text-end text-dark fw-medium py-2">{invoice?.gst || '--'}</td>
                        </tr>

                        <tr>
                          <td className="text-end p-0 pe-5 py-2">
                            <p className="mb-0">Discount :</p>
                          </td>

                          <td className="text-end text-dark fw-medium py-2">-{invoice?.discount || '--'}</td>
                        </tr>

                        <tr className="border-top">
                          <td className="text-end p-0 pe-5 py-2">
                            <p className="mb-0 text-dark fw-semibold">Grand Amount :</p>
                          </td>

                          <td className="text-end text-dark fw-semibold py-2">
                            Rs.
                            {(invoice?.advanceAmount || 0) +
                              (invoice?.firstInstallment || 0) +
                              (invoice?.secondInstallment || 0) +
                              (invoice?.thirdInstallment || 0) +
                              (invoice?.additionalCharges || 0) +
                              (invoice?.tax || 0) +
                              (invoice?.gst || 0) -
                              (invoice?.discount || 0)}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </Col>
              </Row>

              <Row className="mt-3">
                <Col lg={12}>
                  <Alert className="alert-danger alert-icon p-2" role="alert">
                    <div className="d-flex align-items-center">
                      <div className="avatar-sm rounded bg-danger d-flex justify-content-center align-items-center fs-18 me-2 flex-shrink-0">
                        <IconifyIcon icon="bx:info-circle" className="text-white" />
                      </div>

                      <div className="flex-grow-1">All accounts are to be paid within 7 days from receipt of invoice.</div>
                    </div>
                  </Alert>
                </Col>
              </Row>

              <div className="mt-3 mb-1">
                <div className="text-end d-print-none">
                  <button className="btn btn-info width-xl">
                    <IconifyIcon icon="bxl:whatsapp" className="fs-20 me-1" />
                    WhatsApp
                  </button>
                  &nbsp;
                  <button className="btn btn-outline-primary width-xl">
                    <IconifyIcon icon="mdi:email-outline" className="fs-20 me-1" />
                    Mail
                  </button>
                </div>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </>
  )
}

export default InvoiceDetails
