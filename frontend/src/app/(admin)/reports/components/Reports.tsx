'use client'

import React, { useState } from 'react'
import dynamic from 'next/dynamic'
import { Card, CardBody, CardTitle, Col, Row } from 'react-bootstrap'

// pages/_app.tsx
import 'react-quill/dist/quill.snow.css'

// ✅ Fix SSR issue
const ReactQuill = dynamic(() => import('react-quill'), {
  ssr: false,
})

const Reports = () => {
  const [value, setValue] = useState('')

  return (
    <Row>
      <Col xl={12}>
        <Card>
          <div className="d-flex card-header justify-content-between align-items-center">
            <CardTitle as="h4">My Note</CardTitle>
          </div>

          <CardBody>
            {/* ✅ IMPORTANT: give proper height */}
            <div style={{ height: '300px' }}>
              <ReactQuill theme="snow" value={value} onChange={setValue} style={{ height: '250px' }} />
            </div>
          </CardBody>
        </Card>
      </Col>
    </Row>
  )
}

export default Reports
