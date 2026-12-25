import { Fieldset as BaseFieldset } from '@base-ui/react/fieldset';
import { Form as BaseForm } from '@base-ui/react/form';
import { cx } from '../utils/refs';
import styles from './Form.module.css';

export function Form({
  className,
  ...rest
}: Omit<BaseForm.Props, 'className'> & { className?: string }) {
  return <BaseForm {...rest} className={cx(styles.form, className)} />;
}

export const Fieldset = {
  Root({
    className,
    ...rest
  }: Omit<BaseFieldset.Root.Props, 'className'> & { className?: string }) {
    return <BaseFieldset.Root {...rest} className={cx(styles.fieldset, className)} />;
  },
  Legend({
    className,
    ...rest
  }: Omit<BaseFieldset.Legend.Props, 'className'> & { className?: string }) {
    return <BaseFieldset.Legend {...rest} className={cx(styles.legend, className)} />;
  },
};
