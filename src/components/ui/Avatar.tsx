interface AvatarProps {
  initials: string;
  color?: string;
  size?: number;
}

export function Avatar({ initials, color = 'bg-accent', size = 40 }: AvatarProps) {
  return (
    <div style={{ width: size, height: size }} className={`inline-flex items-center justify-center rounded-2xl ${color} text-sm font-semibold text-white`}>
      {initials}
    </div>
  );
}

