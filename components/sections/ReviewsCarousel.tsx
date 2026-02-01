import { Star, User } from 'lucide-react';

const reviews = [
    {
        name: "Jennifer L.",
        date: "2 weeks ago",
        text: "The best dental experience I've ever had! Dr. Sharma was so gentle and explained everything clearly.",
        rating: 5
    },
    {
        name: "Mark T.",
        date: "1 month ago",
        text: "Incredible results with my veneers. The team is professional and the clinic feels like a spa.",
        rating: 5
    },
    {
        name: "Sophie R.",
        date: "3 days ago",
        text: "Emergency appointment was handled quickly. Very grateful for their care on a Sunday!",
        rating: 5
    }
];

export default function ReviewsCarousel() {
    return (
        <section className="py-20 bg-medical-50">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-900 mb-2">Patient Reviews</h2>
                        <div className="flex items-center gap-2">
                            <span className="font-bold text-xl text-navy-900">4.9</span>
                            <div className="flex text-yellow-500">
                                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                            </div>
                            <span className="text-gray-500">(500+ Google Reviews)</span>
                        </div>
                    </div>

                    <a href="#" className="text-teal-600 font-bold hover:underline mt-4 md:mt-0">Read more on Google</a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                                    <User className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-navy-900">{review.name}</h4>
                                    <span className="text-gray-400 text-xs">{review.date}</span>
                                </div>
                            </div>
                            <div className="flex text-yellow-400 mb-4 h-4">
                                {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                            </div>
                            <p className="text-gray-600 italic">"{review.text}"</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
