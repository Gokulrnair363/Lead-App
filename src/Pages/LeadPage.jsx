import React, { useState } from "react";
import { Container, Row, Col, Table, Button, Modal, Form, Dropdown, Badge, Pagination, InputGroup, FormControl, } from "react-bootstrap";

const leadsData = [{
    id: "#3066", name: "Olivia Rhye", company: "Empire Mark", email: "rhye@empiremark.io", phone: "+1 (218) 699-3149", value: "$1,821.02", tag: { text: "Important", variant: "danger" },
    source: "Facebook", assignedImg: "https://tse1.mm.bing.net/th/id/OIP.xhalC9T4j-qTqXbR7p-EOQHaHb?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", status: { text: "Customer", variant: "success" }, created: "Just now",},
{ id: "#3065", name: "Phoenix Baker", company: "Wit Ventures", email: "baker@witventures.com", phone: "+1 (326) 507-6709", value: "$8,398.70", tag: { text: "Follow up", variant: "warning" },
    source: "Facebook",assignedImg: "https://tse4.mm.bing.net/th/id/OIP.rY3568N9jgTppSepWZV5YgHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",status: { text: "Qualified", variant: "warning" }, created: "44 mins ago",},
{ id: "#3064", name: "Lana Steiner", company: "Factor Four", email: "steiner@factorfour.com", phone: "+1 (208) 608-6292", value: "$5,286.94", tag: { text: "Review", variant: "light" },
    source: "LinkedIn", assignedImg: "https://i.pinimg.com/originals/bc/2d/ac/bc2dac2dd7cf506f4f6dc6dfc595ba00.jpg", status: { text: "Working", variant: "light", }, created: "3 hr ago",},
{  id: "#3063",  name: "jim Carry",  company: "Factor Four",email: "steiner@factorfour.com",  phone: "+1 (208) 608-6292",value: "$5,286.94",  tag: { text: "Follow up", variant: "warning" },  source: "LinkedIn",
    assignedImg: "https://tse1.mm.bing.net/th/id/OIP.zCcRDE3gH8yqouh7FyagXgHaHa?r=0&w=642&h=643&rs=1&pid=ImgDetMain&o=7&rm=3", status: { text: "Contacted", variant: "light" },created: "7 hr ago",},
{ id: "#3062",  name: "HarryPotter",  company: "Factor Four",  email: "steiner@factorfour.com",  phone: "+1 (208) 608-6292",  value: "$5,286.94",  tag: { text: "Review", variant: "light" },
    source: "LinkedIn", assignedImg: "https://tse3.mm.bing.net/th/id/OIP._Etcseks3wB3nnc7UDyOPAAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", status: { text: "Qualified", variant: "warning" },  created: "12 hr ago",},
{    id: "#3061",    name: "Lana Montarque",    company: "Factor Four",    email: "steiner@factorfour.com",    phone: "+1 (208) 608-6292",    value: "$5,286.94",    tag: { text: "Review", variant: "light" },
    source: "LinkedIn",    assignedImg: "https://tse1.mm.bing.net/th/id/OIP.8DCwiouRQqKNreHuFiGjiwHaHa?r=0&w=512&h=512&rs=1&pid=ImgDetMain&o=7&rm=3",    status: { text: "Proposal Sent", variant: "light" },    created: "Yesterday",},
];

export default function App() {
    const [showModal, setShowModal] = useState(false);

    const handleNewLead = () => setShowModal(true);
    const handleClose = () => setShowModal(false);
    const SomeMessage = () => {
        setShowModal(false)
        alert("New Lead Data Added")

    }
    return (
        <div className="d-flex p-3">

            {/* Sidebar */}
            <div className="sidebar d-flex flex-column align-items-center p-3 gap-4 bg-white" >
                <i className="fas fa-globe sidebar-icon text-primary" ></i>
                <i className="fas fa-home sidebar-icon"></i>
                <i className="fas fa-user-friends sidebar-icon"></i>
                <i className="fas fa-envelope sidebar-icon"></i>
                <i className="fas fa-phone sidebar-icon"></i>
                <i className="fas fa-file-alt sidebar-icon"></i>
                <i className="fas fa-layer-group sidebar-icon"></i>
                <i className="fas fa-chart-bar sidebar-icon"></i>
                <i className="fas fa-wallet sidebar-icon mt-auto"></i>
                <i className="fas fa-life-ring sidebar-icon"></i>
            </div>


            {/* Main Content */}
            <div className="flex-grow-1 p-2">
                <div className="top-bar p-3 d-flex justify-content-between align-items-center border-bottom">
                    <InputGroup style={{ maxWidth: "400px" }}>
                        <i className="fa-solid fa-bars-staggered" style={{ marginTop: "8px", marginRight: "15px" }}></i>
                        <InputGroup style={{ maxWidth: "350px" }}>
                            <InputGroup.Text className="bg-white border-end-0  border-3">
                                <i className="fa-solid fa-magnifying-glass text-muted"></i>
                            </InputGroup.Text>
                            <FormControl
                                placeholder="Search"
                                className="border-start-0  border-3"
                            />
                        </InputGroup>
                    </InputGroup>
                    <div className="d-flex align-items-center p-1">

                        <i className="fa-solid fa-bell me-3"></i>

                        {/* User Dropdown */}
                        <Dropdown align="end">
                            <Dropdown.Toggle as="div" className="d-flex align-items-center border-0 bg-transparent" id="user-dropdown">
                                <div className="position-relative">
                                    <img
                                        src="https://tse3.mm.bing.net/th/id/OIP.vFq7gBFRmXI1YotfHNtTUQHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
                                        alt="Profile"
                                        className="rounded-circle" style={{ width: "40px", height: '40px' }}
                                    />

                                    {/* online dot */}
                                    <span
                                        className="position-absolute bottom-0 end-0   bg-success  rounded-circle"
                                        style={{ width: "10px", height: "10px" }}
                                    ></span>
                                </div>
                                <div className="ms-2 text-start">
                                    <div className="fw-bold">Pamela Cain</div>
                                    <div className="text-muted" style={{ fontSize: "1 rem" }}>pamela@dyson.com</div>
                                </div>
                            </Dropdown.Toggle>

                            <Dropdown.Menu>
                                <Dropdown.Item>Account</Dropdown.Item>
                                <Dropdown.Item>Billing</Dropdown.Item>
                                <Dropdown.Item>Settings</Dropdown.Item>
                                <Dropdown.Divider />
                                <Dropdown.Item>Logout</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                </div>

                {/* second Div */}
                <div className="d-flex justify-content-between align-items-center p-4 border-bottom bg-white">
                    <div>
                        <h5 className="mb-1 fw-bold">Leads Management</h5>
                        <small className="text-muted">Organize leads and track their progress effectively here</small>
                    </div>

                    <div className="d-flex gap-2">
                        <Button variant="primary" className="d-flex align-items-center" onClick={handleNewLead}>
                            <i className="fa-solid fa-plus me-2"></i>
                            New Leads
                        </Button>
                        <Button variant="outline-secondary" className="d-flex align-items-center">
                            <i className="fa-solid fa-arrow-down-wide-short me-2"></i>
                            Export
                        </Button>
                    </div>
                </div>

                <Container fluid className="mt-3 border border-3 border rounded p-5" >
                    <Row className="text-center" >
                        {[
                            { label: "New", value: "127" },
                            { label: "Contacted", value: "705k" },
                            { label: "Qualified", value: "249k" },
                            { label: "Working", value: "57k" },
                            { label: "Proposal Sent", value: "1.1k" },
                            { label: "Customer", value: "3.7k", color: "green" },
                            { label: "Lost Leads", value: "5.2k", color: "red" },
                        ].map((stat, i) => (
                            <Col key={i}>
                                <p style={{ color: stat.color || "black" }}>{stat.label}</p>
                                <h5>{stat.value}</h5>
                            </Col>
                        ))}
                    </Row>
                </Container>

                <div className="d-flex justify-content-between align-items-center flex-wrap p-3">

                    <div className="d-flex align-items-center" style={{ gap: "10px" }}>
                        <Button variant="outline-secondary" className="border rounded  border-3">
                            <i className="fas fa-filter me-2"></i>
                            <b>Filter</b>
                        </Button>

                        <Button variant="outline-secondary" className="border rounded  border-3">
                            <i className="fas fa-layer-group me-2"></i>
                            <b>Bulk Actions</b>
                        </Button>

                        <Button variant="outline-secondary" className="border rounded  border-3">
                            <i className="fa-solid fa-arrows-rotate"></i>
                        </Button>
                    </div>
                    <div className="d-flex align-items-center mt-2 mt-md-0 p-3 " style={{ gap: "10px" }}>
                        <InputGroup style={{ maxWidth: "250px" }}>
                            <InputGroup.Text className="bg-white border-end-0  border-3">
                                <i className="fa-solid fa-magnifying-glass text-muted"></i>
                            </InputGroup.Text>
                            <FormControl
                                placeholder="Search"
                                className="border-start-0  border-3"
                            />
                        </InputGroup>

                        <Button variant="outline-secondary" className="d-flex align-items-center border rounded  border-3">
                            <i class="fa-solid fa-eye"></i> <b>View</b>
                        </Button>
                    </div>

                </div>

                {/* Table */}

                <Container fluid className="mt-3 border border-3 border rounded p-3 ">
                    <Table >
                        <thead className="align-middle bg-white">
                            <tr>
                                <th>
                                    <Form.Check
                                        type="checkbox"
                                        className="custom-checkbox"
                                        style={{
                                            marginLeft: "1px",
                                            marginTop: "2px",
                                            transform: "scale(1.0)",
                                        }}
                                    />
                                </th>
                                <th>Lead ID</th>
                                <th>Customer</th>
                                <th>Company</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Value</th>
                                <th>Tags</th>
                                <th>Source</th>
                                <th>Assigned</th>
                                <th>Status</th>
                                <th>
                                    Created <i className="fa-solid fa-arrow-up-short-wide ms-1"></i>
                                </th>
                                <th></th>
                            </tr>
                        </thead>

                        <tbody>
                            {leadsData.map((lead, index) => (
                                <tr key={index}>
                                    <td>
                                        <Form.Check />
                                    </td>
                                    <td>{lead.id}</td>
                                    <td className="text-primary">{lead.name}</td>
                                    <td>{lead.company}</td>
                                    <td className="text-primary">{lead.email}</td>
                                    <td className="text-primary">{lead.phone}</td>
                                    <td>{lead.value}</td>
                                    <td>
                                        <Badge className="text-dark border" bg={lead.tag.variant}>{lead.tag.text}</Badge>
                                    </td>
                                    <td>{lead.source}</td>
                                    <td>
                                        <img
                                            src={lead.assignedImg}
                                            alt="Assigned Image"
                                            className="rounded-circle"
                                            style={{ width: "40px", height: "40px" }}
                                        />
                                    </td>
                                    <td>
                                        <Badge className="text-dark border" bg={lead.status.variant}>{lead.status.text}</Badge>
                                    </td>
                                    <td>{lead.created}</td>
                                    <td>
                                        <i className="fas fa-ellipsis-v"></i>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>

                    {/* Pagination */}
                    <div className="d-flex justify-content-between align-items-center p-3">
                        {/* Previous Button */}
                        <button
                            className="btn btn-outline-secondary rounded  border-3"
                            style={{ fontWeight: "500" }}
                        >
                            <i class="fa-solid fa-arrow-left"></i> <b>Previous</b>
                        </button>

                        {/* Pagination Numbers */}
                        <Pagination className="mb-0 ">
                            <Pagination.Item  >1</Pagination.Item>
                            <Pagination.Item>2</Pagination.Item>
                            <Pagination.Item>3</Pagination.Item>
                            <Pagination.Ellipsis disabled />
                            <Pagination.Item>8</Pagination.Item>
                            <Pagination.Item>9</Pagination.Item>
                            <Pagination.Item>10</Pagination.Item>
                        </Pagination>

                        {/* Next Button */}
                        <button
                            className="btn btn-outline-secondary rounded  border-3"
                            style={{ fontWeight: "500" }}
                        >
                            <b>Next</b>  <i class="fa-solid fa-arrow-right"></i>
                        </button>
                    </div>
                </Container>

                {/* Modal */}
                <Modal show={showModal} onHide={handleClose}>
                    <Modal.Header closeButton>
                        <Modal.Title>Add New Lead</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Form>
                            <Form.Group>
                                <Form.Label>Name</Form.Label>
                                <Form.Control type="text" placeholder="Enter name" />
                            </Form.Group>
                            <Form.Group className="mt-2">
                                <Form.Label>Email</Form.Label>
                                <Form.Control type="email" placeholder="Enter email" />
                            </Form.Group>
                            <Form.Group className="mt-2">
                                <Form.Label>Company</Form.Label>
                                <Form.Control type="text" placeholder="Enter company" />
                            </Form.Group>
                            <Form.Group className="mt-2">
                                <Form.Label>Phone</Form.Label>
                                <Form.Control type="text" placeholder="Enter phone" />
                            </Form.Group>
                        </Form>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={handleClose}>
                            Close
                        </Button>
                        <Button variant="primary" onClick={SomeMessage}>Save Lead</Button>
                    </Modal.Footer>
                </Modal>
            </div>
        </div>
    );
}
