'use client'

import Link from 'next/link'

import { Card, CardBody, CardFooter, Col, Row } from 'react-bootstrap'

import IconifyIcon from '@/components/wrappers/IconifyIcon'

import { useStateData } from '../data'

import { StatType } from '../types'

const StatsCard = ({ amount, icon, name, url }: StatType) => {
  return (
    <Col md={4}>
      <Card className="overflow-hidden">
        <CardBody>
          <Row>
            <Col xs={6}>
              <div className="avatar-md bg-soft-primary rounded flex-centered">
                <IconifyIcon icon={icon} className="fs-24 text-primary" />
              </div>
            </Col>

            <Col xs={6} className="text-end">
              <p className="text-muted mb-0 text-truncate">{name}</p>

              <h3 className="text-dark mt-1 mb-0">{amount}</h3>
            </Col>
          </Row>
        </CardBody>

        <CardFooter className="py-2 bg-light bg-opacity-50">
          <div className="d-flex align-items-center justify-content-between">
            <Link href={url} className="text-reset fw-semibold fs-12">
              View More
            </Link>
          </div>
        </CardFooter>
      </Card>
    </Col>
  )
}

const Stats = () => {
  // FIX HERE
  const stateData = useStateData()

  return (
    <Col xxl={12}>
      <Row>
        {stateData?.map((item, idx) => (
          <StatsCard key={idx} {...item} />
        ))}
      </Row>
    </Col>
  )
}

export default Stats
