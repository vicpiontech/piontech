import React, { Fragment } from 'react';
import Header from '../../components/header/Header';
import PageTitle from '../../components/pagetitle/PageTitle';
import Footer from '../../components/footer/Footer';
import Scrollbar from '../../components/scrollbar/scrollbar';
import { ClientsGrid } from '../../components/ClientSection';

const ClientsPage = () => (
    <Fragment>
        <Header />
        <main className="page_content">
            <PageTitle pageTitle="Our Clients" pagesub="Selected Project Experience" pageTop="Clients" />
            <section className="section_space bg-light">
                <div className="container">
                    <div className="heading_block mb-4">
                        <p className="heading_description mb-0">
                            Selected projects delivered across security systems, access automation, ICT infrastructure and data-centre resilience.
                        </p>
                    </div>
                    <ClientsGrid />
                </div>
            </section>
        </main>
        <Footer />
        <Scrollbar />
    </Fragment>
);

export default ClientsPage;
