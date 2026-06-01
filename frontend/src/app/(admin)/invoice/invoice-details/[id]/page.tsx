import { Row } from 'react-bootstrap'
import { Metadata } from 'next'
import InvoiceDetails from '../components/InvoiceDetails'

export const metadata: Metadata = { title: 'Dashboard' }

const InvoiceDetailsPage = () => {
  return (
    <>
      <InvoiceDetails />
    </>
  )
}

export default InvoiceDetailsPage
