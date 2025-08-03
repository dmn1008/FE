import React, { useState, useEffect } from 'react';
import { Typography } from 'antd';
import { useNavigate } from 'react-router-dom';

import SliderComponent from '../../components/SliderComponent/SliderComponent';
import slider1 from '../../assets/images/slider1.png';
import slider2 from '../../assets/images/slider2.png';
import slider3 from '../../assets/images/slider3.png';
import JobList from '../../components/JobList/JobList';
import SearchTag from '../../components/SearchTag/SearchTag';
import SearchAndFeatured from '../../components/SearchAndFeatured/SearchAndFeatured';

import jobs from '../../mockJobs';  // Import jobs ở đây

import '../../styles/HomePage.css';

const HomePage = () => {
    const navigate = useNavigate();

    const [filteredJobs, setFilteredJobs] = useState([]);

    useEffect(() => {
        setFilteredJobs(jobs);
    }, []);

    const handleSearch = (values) => {
        const { query, location } = values;
        let filtered = [...jobs];
        if (query) {
            filtered = filtered.filter((job) =>
                job.title.toLowerCase().includes(query.toLowerCase())
            );
        }
        if (location && location !== 'Tất cả địa điểm') {
            filtered = filtered.filter((job) => job.location === location);
        }
        setFilteredJobs(filtered);
    };

    const handleViewDetail = (id) => {
        navigate(`/jobs/${id}`);
    };

    return (
        <div className="main-container">
            <Typography.Title level={1} className="home-title"></Typography.Title>
            <div className="slider-container">
                <SliderComponent arrImages={[slider1, slider2, slider3]} />
            </div>
            <SearchAndFeatured onSearch={handleSearch} />
            <SearchTag />
            <div className="job-list">
                <JobList jobs={filteredJobs} onViewDetail={handleViewDetail} />
            </div>
        </div>
    );
};

export default HomePage;
