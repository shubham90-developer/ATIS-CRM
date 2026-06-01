'use client'

import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { useGetCollectionQuery } from '@/store/collectionApi'
import React from 'react'
import { Card, CardBody, Col, Row } from 'react-bootstrap'

const CollectionDashboard = () => {
  const { data: collections = [] } = useGetCollectionQuery()

  const safeCollections = Array.isArray(collections) ? collections : []

  // TOTAL SUBTOTAL AMOUNT
  const totalCollection = safeCollections.reduce((sum: number, item: any) => {
    const totalAmount = Number(item.totalAmount || 0)

    const extraCharges = Number(item.additionalCharges || 0) + Number(item.tax || 0) + Number(item.gst || 0)

    const discountAmount = Number(item.discount || 0)

    const received =
      Number(item.advanceAmount || 0) + Number(item.firstInstallment || 0) + Number(item.secondInstallment || 0) + Number(item.thirdInstallment || 0)

    // SAME AS SUBTOTAL FIELD
    const subtotal = totalAmount + extraCharges - discountAmount - received

    return sum + subtotal
  }, 0)

  // TOTAL RECEIVED AMOUNT
  const receivedCollection = safeCollections.reduce((sum: number, item: any) => {
    const received =
      Number(item.advanceAmount || 0) + Number(item.firstInstallment || 0) + Number(item.secondInstallment || 0) + Number(item.thirdInstallment || 0)

    const extraCharges = Number(item.additionalCharges || 0) + Number(item.tax || 0) + Number(item.gst || 0)

    const discountAmount = Number(item.discount || 0)

    // SAME AS RECEIVED FIELD
    const receivedAmount = received + extraCharges - discountAmount

    return sum + receivedAmount
  }, 0)

  // TOTAL PENDING AMOUNT
  const pendingCollection = safeCollections.reduce((sum: number, item: any) => {
    const totalAmount = Number(item.totalAmount || 0)

    const extraCharges = Number(item.additionalCharges || 0) + Number(item.tax || 0) + Number(item.gst || 0)

    const discountAmount = Number(item.discount || 0)

    const received =
      Number(item.advanceAmount || 0) + Number(item.firstInstallment || 0) + Number(item.secondInstallment || 0) + Number(item.thirdInstallment || 0)

    // SAME AS SUBTOTAL FIELD
    const subtotal = totalAmount + extraCharges - discountAmount - received

    // SAME AS RECEIVED FIELD
    const receivedAmount = received + extraCharges - discountAmount

    // SAME AS PENDING FIELD
    const pending = subtotal - receivedAmount

    return sum + pending
  }, 0)

  const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN')}`
  }

  const data = [
    {
      name: 'Total Collection',
      amount: formatCurrency(totalCollection),
      icon: 'mdi:currency-inr',
    },
    {
      name: 'Pending Collection',
      amount: formatCurrency(pendingCollection),
      icon: 'mdi:clock-outline',
    },
    {
      name: 'Received Collection',
      amount: formatCurrency(receivedCollection),
      icon: 'mdi:check-circle',
    },
  ]

  return (
    <Row>
      {data.map((item, index) => (
        <Col md={6} xl={4} key={index}>
          <Card className="overflow-hidden shadow-sm">
            <CardBody>
              <Row className="align-items-center">
                <Col xs={6}>
                  <div className="avatar-md bg-soft-primary rounded d-flex align-items-center justify-content-center">
                    <IconifyIcon icon={item.icon} className="fs-24 text-primary" />
                  </div>
                </Col>

                <Col xs={6} className="text-end">
                  <p className="text-muted mb-1">{item.name}</p>
                  <h4 className="text-dark mb-0">{item.amount}</h4>
                </Col>
              </Row>
            </CardBody>
          </Card>
        </Col>
      ))}
    </Row>
  )
}

export default CollectionDashboard
