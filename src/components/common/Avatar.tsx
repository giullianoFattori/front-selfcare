interface AvatarProps {
  name?: string;
  initials?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses: Record<NonNullable<AvatarProps['size']>, string> = {
  sm: 'h-8 w-8 text-sm',
  md: 'h-10 w-10 text-base',
  lg: 'h-14 w-14 text-lg'
};

const Avatar = ({ name, initials, size = 'md' }: AvatarProps): JSX.Element => {
  const label = initials ?? name?.slice(0, 2).toUpperCase() ?? '?';

  return (
    <div
      className={`flex items-center justify-center rounded-full bg-primary-500 font-semibold text-white ${sizeClasses[size]}`}
      aria-label={name ?? 'Avatar do usuário'}
    >
      {label}
    </div>
  );
};

export default Avatar;
