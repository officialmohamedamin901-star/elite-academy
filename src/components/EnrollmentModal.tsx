import React, { useState } from 'react';
import { SCHOOL_INFO } from '../data/schoolData';
import { X, CheckCircle2, User, Phone, Mail, GraduationCap, MapPin, Bus, Utensils, Send, FileText } from 'lucide-react';

interface EnrollmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EnrollmentModal: React.FC<EnrollmentModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitted, setSubmitted] = useState(false);
  const [refCode, setRefCode] = useState('');

  // Form state
  const [formData, setFormData] = useState({
    childName: '',
    dateOfBirth: '',
    gender: 'Boy',
    gradeApplying: 'Grade 1',
    previousSchool: '',
    parentName: '',
    parentPhone: '',
    parentEmail: '',
    idNumber: '',
    busRequired: 'Yes',
    lunchRequired: 'Yes',
    specialNotes: ''
  });

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep((prev) => (prev + 1) as 2 | 3);
    } else {
      // Complete submission
      const code = 'EIA-2026-' + Math.floor(1000 + Math.random() * 9000);
      setRefCode(code);
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setStep(1);
    onClose();
  };

  const gradeOptions = [
    'PP1 (Pre-Primary 1)',
    'PP2 (Pre-Primary 2)',
    'Grade 1 (Lower Primary)',
    'Grade 2 (Lower Primary)',
    'Grade 3 (Lower Primary)',
    'Grade 4 (Upper Primary)',
    'Grade 5 (Upper Primary)',
    'Grade 6 (Upper Primary)',
    'Grade 7 (Junior Secondary)',
    'Grade 8 (Junior Secondary)',
    'Grade 9 (Junior Secondary)'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-chocolate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-warm-bg dark:bg-chocolate-900 border border-chocolate-800/30 rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="bg-chocolate-900 text-gold-300 p-6 flex items-center justify-between border-b border-gold-500/20">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-chocolate-800 text-gold-400 flex items-center justify-center border border-gold-500/30">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-xl text-warm-bg">
                Online Student Admission
              </h2>
              <p className="text-xs text-gold-300/80">
                Elite Integrated Academy • Term III 2026 / 2027
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-warm-bg/70 hover:text-white rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {submitted ? (
            <div className="text-center py-8 space-y-6">
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <div className="space-y-2">
                <h3 className="font-heading font-bold text-2xl text-chocolate-900 dark:text-gold-300">
                  Admission Application Received!
                </h3>
                <p className="text-sm text-chocolate-800/80 dark:text-warm-bg/80 max-w-md mx-auto">
                  Thank you, <span className="font-semibold">{formData.parentName}</span>. We have registered your application for <span className="font-semibold">{formData.childName}</span> for <span className="font-semibold">{formData.gradeApplying}</span>.
                </p>
              </div>

              <div className="p-5 bg-white dark:bg-chocolate-950 rounded-2xl border border-gold-500/30 max-w-md mx-auto text-left space-y-3">
                <div className="flex justify-between items-center text-xs text-chocolate-700 dark:text-warm-bg/70 pb-2 border-b border-soft-beige dark:border-chocolate-800">
                  <span>Application Reference Code:</span>
                  <span className="font-mono font-bold text-sm text-caramel-600 dark:text-gold-400">{refCode}</span>
                </div>
                <div className="text-xs space-y-1 text-chocolate-800/80 dark:text-warm-bg/80">
                  <div>• <strong>Student:</strong> {formData.childName}</div>
                  <div>• <strong>Grade:</strong> {formData.gradeApplying}</div>
                  <div>• <strong>Parent Contact:</strong> {formData.parentPhone}</div>
                  <div>• <strong>Transport Needed:</strong> {formData.busRequired}</div>
                </div>
              </div>

              <div className="text-xs text-chocolate-800/70 dark:text-warm-bg/60 max-w-md mx-auto">
                Our Admissions Registrar will contact you via phone or SMS within 24 hours to schedule an in-person assessment and campus tour.
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
                <a
                  href={`https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=${encodeURIComponent(`Hello Admissions, I submitted an application ref: ${refCode} for my child ${formData.childName}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-medium text-sm flex items-center justify-center space-x-2 shadow-md cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                  <span>Confirm via WhatsApp</span>
                </a>
                <button
                  onClick={handleReset}
                  className="px-5 py-2.5 bg-chocolate-800 hover:bg-chocolate-900 text-gold-300 rounded-xl font-medium text-sm cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleNext} className="space-y-6">
              
              {/* Stepper Header */}
              <div className="flex items-center justify-between pb-4 border-b border-soft-beige dark:border-chocolate-800 text-xs font-semibold">
                <div className={`flex items-center space-x-2 ${step >= 1 ? 'text-caramel-600 dark:text-gold-400' : 'text-chocolate-800/40'}`}>
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step >= 1 ? 'bg-caramel-500 text-white' : 'bg-soft-beige text-chocolate-800'}`}>1</span>
                  <span>Student Information</span>
                </div>
                <div className={`flex items-center space-x-2 ${step >= 2 ? 'text-caramel-600 dark:text-gold-400' : 'text-chocolate-800/40'}`}>
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step >= 2 ? 'bg-caramel-500 text-white' : 'bg-soft-beige text-chocolate-800'}`}>2</span>
                  <span>Parent & Services</span>
                </div>
                <div className={`flex items-center space-x-2 ${step >= 3 ? 'text-caramel-600 dark:text-gold-400' : 'text-chocolate-800/40'}`}>
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step >= 3 ? 'bg-caramel-500 text-white' : 'bg-soft-beige text-chocolate-800'}`}>3</span>
                  <span>Review & Submit</span>
                </div>
              </div>

              {/* STEP 1 */}
              {step === 1 && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-chocolate-900 dark:text-gold-300">
                      Child's Full Name (As in Birth Certificate) *
                    </label>
                    <input
                      type="text"
                      name="childName"
                      required
                      placeholder="e.g. Abdullahi Hassan Mohamed"
                      value={formData.childName}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-chocolate-950 border border-chocolate-900/10 dark:border-chocolate-800 focus:border-caramel-500 text-sm text-chocolate-900 dark:text-warm-bg focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-chocolate-900 dark:text-gold-300">
                        Date of Birth *
                      </label>
                      <input
                        type="date"
                        name="dateOfBirth"
                        required
                        value={formData.dateOfBirth}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-chocolate-950 border border-chocolate-900/10 dark:border-chocolate-800 focus:border-caramel-500 text-sm text-chocolate-900 dark:text-warm-bg focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-chocolate-900 dark:text-gold-300">
                        Gender *
                      </label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-chocolate-950 border border-chocolate-900/10 dark:border-chocolate-800 focus:border-caramel-500 text-sm text-chocolate-900 dark:text-warm-bg focus:outline-none"
                      >
                        <option value="Boy">Boy</option>
                        <option value="Girl">Girl</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-chocolate-900 dark:text-gold-300">
                      Grade Applying For *
                    </label>
                    <select
                      name="gradeApplying"
                      value={formData.gradeApplying}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-chocolate-950 border border-chocolate-900/10 dark:border-chocolate-800 focus:border-caramel-500 text-sm text-chocolate-900 dark:text-warm-bg focus:outline-none"
                    >
                      {gradeOptions.map((g) => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-chocolate-900 dark:text-gold-300">
                      Previous School / Preschool Attended (Optional)
                    </label>
                    <input
                      type="text"
                      name="previousSchool"
                      placeholder="e.g. Wajir Primary or None for PP1"
                      value={formData.previousSchool}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-chocolate-950 border border-chocolate-900/10 dark:border-chocolate-800 focus:border-caramel-500 text-sm text-chocolate-900 dark:text-warm-bg focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-chocolate-900 dark:text-gold-300">
                      Parent / Guardian Full Name *
                    </label>
                    <input
                      type="text"
                      name="parentName"
                      required
                      placeholder="e.g. Fatuma Abdi Hassan"
                      value={formData.parentName}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-chocolate-950 border border-chocolate-900/10 dark:border-chocolate-800 focus:border-caramel-500 text-sm text-chocolate-900 dark:text-warm-bg focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-chocolate-900 dark:text-gold-300">
                        Phone Number (MPESA / WhatsApp) *
                      </label>
                      <input
                        type="tel"
                        name="parentPhone"
                        required
                        placeholder="07XX XXX XXX"
                        value={formData.parentPhone}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-chocolate-950 border border-chocolate-900/10 dark:border-chocolate-800 focus:border-caramel-500 text-sm text-chocolate-900 dark:text-warm-bg focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-chocolate-900 dark:text-gold-300">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        name="parentEmail"
                        placeholder="parent@example.com"
                        value={formData.parentEmail}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-chocolate-950 border border-chocolate-900/10 dark:border-chocolate-800 focus:border-caramel-500 text-sm text-chocolate-900 dark:text-warm-bg focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-chocolate-900 dark:text-gold-300 flex items-center space-x-1">
                        <Bus className="w-3.5 h-3.5 text-caramel-500" />
                        <span>Require School Bus Transport?</span>
                      </label>
                      <select
                        name="busRequired"
                        value={formData.busRequired}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-chocolate-950 border border-chocolate-900/10 dark:border-chocolate-800 focus:border-caramel-500 text-sm text-chocolate-900 dark:text-warm-bg focus:outline-none"
                      >
                        <option value="Yes - Morning & Afternoon">Yes - Morning & Afternoon</option>
                        <option value="Yes - One Way">Yes - One Way</option>
                        <option value="No - Self Drop/Pick">No - Self Drop & Pick</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-chocolate-900 dark:text-gold-300 flex items-center space-x-1">
                        <Utensils className="w-3.5 h-3.5 text-caramel-500" />
                        <span>Enroll in School Hot Lunch Program?</span>
                      </label>
                      <select
                        name="lunchRequired"
                        value={formData.lunchRequired}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-chocolate-950 border border-chocolate-900/10 dark:border-chocolate-800 focus:border-caramel-500 text-sm text-chocolate-900 dark:text-warm-bg focus:outline-none"
                      >
                        <option value="Yes">Yes - Include School Lunch</option>
                        <option value="No">No - Packed Lunch from Home</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3 */}
              {step === 3 && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <div className="p-4 rounded-2xl bg-soft-beige dark:bg-chocolate-950 border border-chocolate-900/10 text-xs space-y-2">
                    <div className="font-semibold text-chocolate-900 dark:text-gold-300 uppercase tracking-wider">
                      Application Summary Review
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-chocolate-800/90 dark:text-warm-bg/90">
                      <div><strong>Learner:</strong> {formData.childName || 'N/A'}</div>
                      <div><strong>Grade:</strong> {formData.gradeApplying}</div>
                      <div><strong>Parent:</strong> {formData.parentName || 'N/A'}</div>
                      <div><strong>Phone:</strong> {formData.parentPhone || 'N/A'}</div>
                      <div><strong>Bus Service:</strong> {formData.busRequired}</div>
                      <div><strong>Lunch Program:</strong> {formData.lunchRequired}</div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-chocolate-900 dark:text-gold-300">
                      Medical Conditions or Special Educational Needs (Optional)
                    </label>
                    <textarea
                      name="specialNotes"
                      rows={3}
                      placeholder="e.g. Asthma, food allergies, speech therapy notes..."
                      value={formData.specialNotes}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-chocolate-950 border border-chocolate-900/10 dark:border-chocolate-800 focus:border-caramel-500 text-sm text-chocolate-900 dark:text-warm-bg focus:outline-none"
                    ></textarea>
                  </div>

                  <div className="p-3 bg-gold-100/60 dark:bg-chocolate-800/80 rounded-xl text-xs text-chocolate-900 dark:text-gold-300 flex items-start space-x-2">
                    <FileText className="w-4 h-4 shrink-0 text-gold-600 mt-0.5" />
                    <span>
                      By submitting this form, you confirm that all details provided are accurate and complete. Physical document verification will be conducted at the school registry.
                    </span>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between items-center pt-4 border-t border-soft-beige dark:border-chocolate-800">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((prev) => (prev - 1) as 1 | 2)}
                    className="px-4 py-2 bg-soft-beige dark:bg-chocolate-800 text-chocolate-800 dark:text-warm-bg text-sm font-medium rounded-xl hover:bg-chocolate-200 cursor-pointer"
                  >
                    Back
                  </button>
                ) : (
                  <div></div>
                )}

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-chocolate-800 hover:bg-chocolate-900 text-gold-300 text-sm font-semibold rounded-xl shadow-md border border-gold-500/30 flex items-center space-x-2 cursor-pointer"
                >
                  <span>{step === 3 ? 'Submit Application' : 'Next Step'}</span>
                  <Send className="w-4 h-4" />
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
