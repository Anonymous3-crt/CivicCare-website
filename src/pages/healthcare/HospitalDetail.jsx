import { useParams, useNavigate } from 'react-router-dom';
import { MdStar, MdLocationOn, MdPhone, MdAccessTime, MdArrowBack, MdShare, MdEmergency } from 'react-icons/md';
import Container from '../../components/ui/Container';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { hospitals } from '../../data/healthcare';

export default function HospitalDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const hospital = hospitals.find((h) => h.id === Number(id));

  if (!hospital) {
    return (
      <div className="flex min-h-screen items-center justify-center pt-20">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Hospital Not Found</h2>
          <p className="mt-2 text-gray-500">The hospital you're looking for doesn't exist.</p>
          <Button variant="primary" className="mt-6" onClick={() => navigate('/hospitals')}>
            Back to Hospitals
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 sm:pt-24">
      <section className="relative h-64 sm:h-80 lg:h-96">
        <img
          src={hospital.gallery[0] || hospital.image}
          alt={hospital.name}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
        <Container className="absolute bottom-0 left-0 right-0 pb-6 sm:pb-8">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/30"
            >
              <MdArrowBack className="h-4 w-4" /> Back
            </button>
            <button className="flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/30">
              <MdShare className="h-4 w-4" /> Share
            </button>
          </div>
        </Container>
      </section>

      <section className="border-b border-gray-100 bg-white pb-6 pt-6 dark:border-gray-800 dark:bg-gray-900">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">{hospital.name}</h1>
                <Badge variant="danger">{hospital.emergencyStatus}</Badge>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                <span className="flex items-center gap-1">
                  <MdLocationOn className="h-4 w-4" /> {hospital.address}
                </span>
                <span className="flex items-center gap-1">
                  <MdPhone className="h-4 w-4" /> {hospital.phone}
                </span>
                <span className="flex items-center gap-1">
                  <MdAccessTime className="h-4 w-4" /> {hospital.openHours}
                </span>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-4">
              <div className="text-right">
                <div className="flex items-center gap-1 text-lg font-bold text-amber-500">
                  <MdStar className="h-5 w-5" />
                  {hospital.rating}
                </div>
                <p className="text-sm text-gray-400">{hospital.reviews.length} reviews</p>
              </div>
              <Button href={`tel:${hospital.emergencyContact}`} variant="primary" size="lg">
                <MdEmergency className="h-5 w-5" /> Emergency
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">Departments</h2>
                <div className="flex flex-wrap gap-2">
                  {hospital.departments.map((dept) => (
                    <Badge key={dept} variant="civic" className="text-sm px-4 py-1.5">{dept}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">Doctors</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {hospital.doctors.map((doc) => (
                    <div key={doc.id} className="flex items-start gap-4 rounded-xl border border-gray-100 p-4 dark:border-gray-800">
                      <img src={doc.photo} alt={doc.name} className="h-14 w-14 shrink-0 rounded-full object-cover" loading="lazy" />
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">{doc.name}</h4>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{doc.specialty}</p>
                        <div className="mt-1 flex items-center gap-3 text-xs text-gray-400">
                          <span className="flex items-center gap-1">
                            <MdStar className="h-3.5 w-3.5 text-amber-500" /> {doc.rating}
                          </span>
                          <span>{doc.experience}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">Services & Facilities</h2>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-gray-100 p-4 dark:border-gray-800">
                    <h4 className="mb-3 font-semibold text-gray-900 dark:text-white">Medical Services</h4>
                    <ul className="space-y-2">
                      {hospital.services.map((s) => (
                        <li key={s} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-civic-500" /> {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-gray-100 p-4 dark:border-gray-800">
                    <h4 className="mb-3 font-semibold text-gray-900 dark:text-white">Facilities</h4>
                    <ul className="space-y-2">
                      {hospital.facilities.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">Reviews</h2>
                <div className="space-y-4">
                  {hospital.reviews.map((review) => (
                    <div key={review.id} className="rounded-xl border border-gray-100 p-4 dark:border-gray-800">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-gray-900 dark:text-white">{review.name}</h4>
                        <div className="flex items-center gap-1 text-sm font-medium text-amber-500">
                          <MdStar className="h-4 w-4" />
                          {review.rating}
                        </div>
                      </div>
                      <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{review.comment}</p>
                      <p className="mt-2 text-xs text-gray-400">{review.date}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl border border-gray-100 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
                <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">Emergency Contact</h3>
                <a
                  href={`tel:${hospital.emergencyContact}`}
                  className="flex items-center gap-3 rounded-xl bg-red-50 p-4 text-red-700 transition-colors hover:bg-red-100 dark:bg-red-900/20 dark:text-red-300 dark:hover:bg-red-900/30"
                >
                  <MdPhone className="h-6 w-6" />
                  <div>
                    <p className="font-semibold">{hospital.emergencyContact}</p>
                    <p className="text-sm opacity-80">Available 24/7</p>
                  </div>
                </a>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
                <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">Gallery</h3>
                <div className="grid grid-cols-2 gap-2">
                  {hospital.gallery.map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt={`${hospital.name} gallery ${i + 1}`}
                      className="h-24 w-full rounded-lg object-cover sm:h-28"
                      loading="lazy"
                    />
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
                <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">Quick Info</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Available Beds</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{hospital.availableBeds}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Departments</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{hospital.departments.length}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Doctors</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{hospital.doctors.length}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Operating Hours</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{hospital.openHours}</span>
                  </div>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  className="mt-4 w-full"
                  onClick={() => window.open(`https://maps.google.com/?q=${hospital.lat},${hospital.lng}`, '_blank')}
                >
                  <MdLocationOn className="h-4 w-4" /> Get Directions
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
