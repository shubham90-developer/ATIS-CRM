import React from 'react'
import { Card, CardBody, CardHeader, CardTitle } from 'react-bootstrap'

const Settings = () => {
  return (
    <>
      <form>
        <Card>
          <CardHeader>
            <CardTitle as={'h4'}>Change Password</CardTitle>
          </CardHeader>
          <CardBody>
            <div className="mb-3">
              <label className="form-label">Old Password</label>
              <input type="password" className="form-control" placeholder="Enter Password" />
            </div>
            <div className="mb-3">
              <label className="form-label">New Password</label>
              <input type="password" className="form-control" placeholder="Enter Password" />
            </div>
            <div className="mb-3">
              <label className="form-label">Confirm Password</label>
              <input type="password" className="form-control" placeholder="Enter Password" />
            </div>
            {/* Submit */}
            <button type="submit" className="btn btn-primary w-100 mt-1">
              Submit
            </button>
          </CardBody>
        </Card>
      </form>
    </>
  )
}

export default Settings
