import React from 'react';
import { FaMapMarkerAlt, FaDollarSign, FaClock } from 'react-icons/fa';

const JobList = ({ jobs, onViewDetail }) => {
    return (
        <div className="job-list grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {jobs.map((job) => (
                <div
                    key={job.id}
                    className="item-job-box item-hover-job p-8 bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
                >
                    {/* Job Title */}
                    <h3 className="field-job-title text-xl font-medium text-gray-800 mb-5 line-clamp-2">
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); onViewDetail(job.id); }}
                            className="hover:text-blue-600"
                        >
                            {job.title || 'No title'}
                        </a>
                    </h3>

                    {/* Company Image and Info */}
                    <div className="flex items-start mb-6">
                        <div className="field-thumbnail mr-6">
                            <a href="#" onClick={(e) => { e.preventDefault(); onViewDetail(job.id); }}>
                                <div className="img-thumbnail-cover">
                                    <img
                                        src={job.companyImage || 'https://via.placeholder.com/80'}
                                        alt={`${job.company} logo`}
                                        className="w-24 h-24 object-cover rounded-full"
                                    />
                                </div>
                            </a>
                        </div>
                        <div className="flex-1">
                            <div className="field-job-company text-base text-gray-600 mb-2">
                                <a href="#" onClick={(e) => { e.preventDefault(); onViewDetail(job.id); }} className="hover:text-gray-900">
                                    {job.company || 'No company'}
                                </a>
                            </div>
                            <div className="text-base text-gray-700 space-y-2">
                                <span className="flex items-center">
                                    <FaDollarSign className="mr-3 text-green-500" />
                                    {job.salary || 'Thương lượng'}
                                </span>
                                <span className="flex items-center">
                                    <FaMapMarkerAlt className="mr-3 text-blue-500" />
                                    {job.location || 'No location'}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Deadline */}
                    <hr className="my-4 border-gray-200" />
                    <span className="times text-base text-gray-600 flex justify-end items-center">
                        <FaClock className="mr-3 text-gray-500" />
                        Còn {job.daysLeft || '28'} ngày
                    </span>
                </div>
            ))}
        </div>
    );
};

export default JobList;