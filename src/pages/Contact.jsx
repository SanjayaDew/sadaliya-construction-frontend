import { useRef, useState } from 'react';
import contactImage from '../assets/Images/Contact-image.png';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB per file
const MAX_FILES = 5;

const allowedExtensions = ['.docx', '.pdf', '.pptx', '.xlsx'];

function Contact() {
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: '',
  });

  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({
    type: '',
    message: '',
  });

  // Update form fields
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Validate and add attachments
  const addFiles = (selectedFiles) => {
    const incomingFiles = Array.from(selectedFiles);

    const validFiles = [];
    const errors = [];

    incomingFiles.forEach((file) => {
      const extension = `.${file.name.split('.').pop().toLowerCase()}`;

      if (!allowedExtensions.includes(extension)) {
        errors.push(`${file.name}: Unsupported file type.`);
      } else if (file.size > MAX_FILE_SIZE) {
        errors.push(`${file.name}: File exceeds 5 MB.`);
      } else {
        validFiles.push(file);
      }
    });

    const combinedFiles = [...files, ...validFiles];

    if (combinedFiles.length > MAX_FILES) {
      errors.push(`You can attach a maximum of ${MAX_FILES} files.`);
    }

    setFiles(combinedFiles.slice(0, MAX_FILES));

    setStatus({
      type: errors.length ? 'error' : '',
      message: errors.join(' '),
    });
  };

  // Remove an attachment
  const removeFile = (index) => {
    setFiles((previous) =>
      previous.filter((_, fileIndex) => fileIndex !== index)
    );
  };

  // Handle drag and drop
  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    addFiles(event.dataTransfer.files);
  };

  // Submit inquiry
  const handleSubmit = async (event) => {
    event.preventDefault();

    setStatus({ type: '', message: '' });
    setIsSubmitting(true);

    try {
      const data = new FormData();

      data.append('fullName', formData.fullName);
      data.append('email', formData.email);
      data.append('phone', formData.phone);
      data.append('message', formData.message);

      files.forEach((file) => {
        data.append('attachments', file);
      });

      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_API_URL}/api/contact`,
        {
          method: 'POST',
          body: data,
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to send your inquiry.');
      }

      setStatus({
        type: 'success',
        message:
          'Your inquiry has been sent successfully! We will contact you soon.',
      });

      setFormData({
        fullName: '',
        email: '',
        phone: '',
        message: '',
      });

      setFiles([]);

      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Something went wrong. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="bg-brand-dark text-white">
        {/* Contact Hero */}
        <section className="mx-auto grid max-w-[1240px] items-center gap-12 px-6 pt-36 pb-16 lg:grid-cols-2 lg:gap-16 lg:pt-40 lg:pb-24">
          {/* Contact Information */}
          <div>
            <p className="text-lg font-medium">
              Let's <span className="text-brand-orange">Build</span>
            </p>

            <h1 className="mt-1 text-4xl font-bold tracking-tight sm:text-5xl">
              Something <span className="text-brand-orange">Together</span>
            </h1>

            <p className="mt-5 text-lg">Have a construction project in mind?</p>

            <p className="mt-2 leading-relaxed text-white/75">
              Contact SadaLiya Construction and tell us about your requirements.
            </p>

            <div className="mt-8 space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4">
                <span className="text-brand-orange text-3xl">◉</span>
                <div>
                  <h2 className="font-semibold">VISIT US</h2>
                  <p className="mt-1 text-white/75">
                    No. 130, Main Street, Matara, Sri Lanka
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <span className="text-brand-orange text-3xl">☎</span>
                <div>
                  <h2 className="font-semibold">CALL US</h2>
                  <a
                    href="tel:+94778525238"
                    className="hover:text-brand-orange mt-1 text-white/75"
                  >
                    +94 77 852 5238
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <span className="text-brand-orange text-3xl">✉</span>
                <div>
                  <h2 className="font-semibold">EMAIL US</h2>
                  <a
                    href="mailto:sandaliyaconstruction@gmail.com"
                    className="hover:text-brand-orange mt-1 break-all text-white/75"
                  >
                    sandaliyaconstruction@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <a
              href="#inquiry-form"
              className="border-brand-orange text-brand-orange hover:bg-brand-orange mt-8 inline-flex items-center gap-2 rounded-lg border-2 px-6 py-2.5 font-semibold transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Start Your Project <span>→</span>
            </a>
          </div>

          {/* Contact Image */}
          <div className="relative">
            <div className="bg-brand-orange/20 absolute -inset-4 -z-0 rounded-full blur-3xl" />
            <img
              src={contactImage}
              alt="Construction professionals discussing a building project"
              className="relative right-0 bottom-0 hidden h-[98%] w-auto scale-150 -scale-x-150 object-contain object-bottom lg:block"
            />
          </div>
        </section>

        {/* Inquiry Form */}
        <section
          id="inquiry-form"
          className="mx-auto max-w-[1120px] px-6 pb-24"
        >
          <form
            onSubmit={handleSubmit}
            className="border-brand-orange rounded-3xl border-2 bg-[#C75B19] p-6 shadow-xl sm:p-10 lg:p-12"
          >
            <div className="grid gap-5">
              {/* Full Name */}
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Full Name"
                aria-label="Full Name"
                autoComplete="name"
                required
                className="text-brand-dark focus:ring-brand-dark w-full rounded-lg bg-white px-4 py-3 outline-none focus:ring-2"
              />

              {/* Email and Phone */}
              <div className="grid gap-5 sm:grid-cols-2">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  aria-label="Email Address"
                  autoComplete="email"
                  required
                  className="text-brand-dark focus:ring-brand-dark w-full rounded-lg bg-white px-4 py-3 outline-none focus:ring-2"
                />

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  aria-label="Phone Number"
                  autoComplete="tel"
                  required
                  className="text-brand-dark focus:ring-brand-dark w-full rounded-lg bg-white px-4 py-3 outline-none focus:ring-2"
                />
              </div>

              {/* Message */}
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your construction project..."
                aria-label="Your Message"
                rows={7}
                required
                className="text-brand-dark focus:ring-brand-dark w-full resize-y rounded-lg bg-white px-4 py-3 outline-none focus:ring-2"
              />

              {/* Attachments */}
              <div>
                <p className="mb-3 text-sm text-white">
                  If you have any documents such as drawings or BOQ, please
                  attach them here.
                </p>

                <div
                  onDragOver={(event) => {
                    event.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  className={`grid min-h-44 items-center gap-5 rounded-2xl border-2 border-dashed p-6 text-center transition sm:grid-cols-2 ${
                    isDragging ? 'border-white bg-white/15' : 'border-white/60'
                  }`}
                >
                  <div className="flex flex-col items-center justify-center gap-2">
                    <span className="text-5xl">☁</span>
                    <p className="font-medium">Drag and drop files here</p>
                  </div>

                  <div className="flex flex-col items-center gap-2 border-t border-white/40 pt-5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
                    <p>Or choose files</p>

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full max-w-xs rounded-lg bg-blue-500 px-5 py-2 font-medium text-white transition hover:bg-blue-600"
                    >
                      Browse your files
                    </button>

                    <p className="text-xs text-white/80">
                      PDF, DOCX, PPTX, XLSX · Max 5 MB each · Up to 5 files
                    </p>

                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept=".pdf,.docx,.pptx,.xlsx"
                      onChange={(event) => {
                        addFiles(event.target.files);
                        event.target.value = '';
                      }}
                      className="hidden"
                    />
                  </div>
                </div>

                {/* Selected files */}
                {files.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {files.map((file, index) => (
                      <li
                        key={`${file.name}-${index}`}
                        className="flex items-center justify-between gap-3 rounded-lg bg-black/15 px-4 py-3 text-sm"
                      >
                        <span className="break-all">{file.name}</span>

                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          aria-label={`Remove ${file.name}`}
                          className="shrink-0 font-bold hover:text-white/70"
                        >
                          ✕
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Submission feedback */}
              {status.message && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-lg p-4 text-sm font-medium ${
                    status.type === 'success'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {status.message}
                </div>
              )}

              {/* Submit */}
              <div className="pt-4 text-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-brand-orange hover:text-brand-orange rounded-xl px-8 py-3 font-semibold text-white transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? 'Sending Inquiry...' : 'Send Inquiry'}
                </button>
              </div>
            </div>
          </form>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Contact;
