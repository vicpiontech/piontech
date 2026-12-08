import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { clients } from './clientsData';

export { clients };

const ClientLogo = ({ client }) => (
    <div className="client_logo_image">
        <Image
            src={client.logo}
            alt={`${client.name} logo`}
            fill
            sizes="180px"
            style={{ objectFit: 'contain' }}
        />
    </div>
);

export const ClientCard = ({ client }) => (
    <div className="card h-100 shadow-sm border-0">
        <div className="card-body d-flex flex-column">
            <div className="mb-4 text-center">
                <div className="client_logo_tile d-inline-flex align-items-center justify-content-center rounded-4 bg-white px-4 py-3 shadow-sm">
                    <ClientLogo client={client} />
                </div>
            </div>
            <h3 className="h5 text-center">{client.name}</h3>
            <p className="text-muted text-center small mb-4">{client.sector}</p>
            <div className="small flex-grow-1 mt-3">
                <span className="text-muted d-block mb-1">Key Projects</span>
                <ul className="list-unstyled mb-0">
                    {client.keyProjects.map((project) => (
                        <li key={project} className="d-flex align-items-start mb-2">
                            <i className="fa-solid fa-check text-primary me-2 mt-1" aria-hidden="true"></i>
                            <span>{project}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </div>
);

export const ClientsGrid = () => (
    <div className="row g-4">
        {clients.map((client) => (
            <div className="col-xl-4 col-lg-6" key={client.id}>
                <ClientCard client={client} />
            </div>
        ))}
    </div>
);

const ClientSection = () => (
    <section className="section_space bg-light">
        <div className="container">
            <div className="heading_block text-center mb-4">
                <div className="heading_focus_text has_underline d-inline-flex" style={{ backgroundImage: `url(${'/images/shapes/shape_title_under_line.svg'})` }}>
                    Selected Project Experience
                </div>
                <h2 className="heading_text mb-0">
                    Our Clients
                </h2>
                <p className="heading_description mb-0">
                    Selected projects delivered across security systems, access automation, ICT infrastructure and data-centre resilience.
                </p>
            </div>
            <ClientsGrid />
            <div className="text-center mt-5">
                <Link className="btn" href="/clients">
                    <span className="btn_label" data-text="View All Clients">View All Clients</span>
                    <span className="btn_icon">
                        <i className="fa-solid fa-arrow-right"></i>
                    </span>
                </Link>
            </div>
        </div>
    </section>
);

export default ClientSection;
