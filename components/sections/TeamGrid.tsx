import Image from 'next/image';

const team = [
    {
        name: 'Dr. A. Sharma',
        role: 'Chief Dentist',
        image: '/images/team-1.png',
        bio: 'Specialist in cosmetic dentistry with 15 years of experience.'
    },
    {
        name: 'Dr. Emily Chen',
        role: 'Orthodontist',
        image: '/images/team-2.png',
        bio: 'Expert in Invisalign and traditional braces for all ages.'
    },
    {
        name: 'Dr. Sarah Jones',
        role: 'Pediatric Dentist',
        image: '/images/team-3.png',
        bio: 'Making dental visits fun and comfortable for children.'
    },
    {
        name: 'Dr. Michael Brown',
        role: 'Oral Surgeon',
        image: '/images/team-4.png',
        bio: 'Specializing in complex extractions and dental implants.'
    }
];

export default function TeamGrid() {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-900 mb-4">Meet Our Specialists</h2>
                    <p className="text-gray-600">
                        Our team of board-certified doctors is dedicated to providing the highest standard of care.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {team.map((member, index) => (
                        <div key={index} className="group text-center">
                            <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-4 border-teal-50 group-hover:border-teal-200 transition-all duration-300">
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>
                            <h3 className="text-xl font-bold text-navy-900">{member.name}</h3>
                            <p className="text-teal-600 font-medium mb-3">{member.role}</p>
                            <p className="text-gray-500 text-sm">{member.bio}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
