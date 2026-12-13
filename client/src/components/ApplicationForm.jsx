import { motion } from 'framer-motion';

export const STATUSES = ['Wishlist', 'Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];

export default function ApplicationForm({ item, onSave, onClose }) {
  const submit = (e) => {
    e.preventDefault();
    onSave(Object.fromEntries(new FormData(e.target)));
  };
  const field = (name, label, type = 'text', extra = {}) => (
    <label>{label}
      <input name={name} type={type} {...extra}
        defaultValue={type === 'date' ? item[name]?.slice(0, 10) : item[name]} />
    </label>
  );
  return (
    <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.form className="panel" onSubmit={submit} initial={{ y: 60, scale: 0.95 }}
        animate={{ y: 0, scale: 1 }} exit={{ y: 40 }}>
        <h2>{item._id ? 'Edit application' : 'Add application'}</h2>
        {field('company', 'Company', 'text', { required: true, autoFocus: true })}
        {field('role', 'Role', 'text', { required: true })}
        <label>Status
          <select name="status" defaultValue={item.status || 'Applied'}>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        {field('appliedOn', 'Applied on', 'date')}
        {field('nextDate', 'Next test or interview', 'date')}
        {field('link', 'Job link', 'url')}
        <label>Notes<textarea name="notes" defaultValue={item.notes} maxLength={1000} /></label>
        <button className="primary">Save application</button>
        <button type="button" className="text" onClick={onClose}>Cancel</button>
      </motion.form>
    </motion.div>
  );
}