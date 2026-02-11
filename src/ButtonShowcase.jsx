import { useState } from 'react'
import {
  ArrowRight,
  Download,
  Send,
  Plus,
  Trash2,
  Pencil,
  Check,
  X,
  Search,
  Settings,
  Heart,
  Star,
  Bell,
  Home,
} from 'lucide-react'

/* ─── Button Component ─── */

const VARIANTS = {
  'filled-blue': {
    background: '#2563EB',
    color: '#FFFFFF',
    borderStyle: 'solid',
    borderColor: '#2563EB',
    hoverBg: '#1D4ED8',
    hoverBorder: '#1D4ED8',
    activeBg: '#1E40AF',
  },
  'filled-red': {
    background: '#DC2626',
    color: '#FFFFFF',
    borderStyle: 'solid',
    borderColor: '#DC2626',
    hoverBg: '#B91C1C',
    hoverBorder: '#B91C1C',
    activeBg: '#991B1B',
  },
  'outline-blue': {
    background: 'transparent',
    color: '#2563EB',
    borderStyle: 'solid',
    borderColor: '#2563EB',
    hoverBg: '#EFF6FF',
    hoverBorder: '#1D4ED8',
    activeBg: '#DBEAFE',
  },
  'outline-red': {
    background: 'transparent',
    color: '#DC2626',
    borderStyle: 'solid',
    borderColor: '#DC2626',
    hoverBg: '#FEF2F2',
    hoverBorder: '#B91C1C',
    activeBg: '#FEE2E2',
  },
  'dashed-blue': {
    background: 'transparent',
    color: '#2563EB',
    borderStyle: 'dashed',
    borderColor: '#2563EB',
    hoverBg: '#EFF6FF',
    hoverBorder: '#1D4ED8',
    activeBg: '#DBEAFE',
  },
  'dashed-red': {
    background: 'transparent',
    color: '#DC2626',
    borderStyle: 'dashed',
    borderColor: '#DC2626',
    hoverBg: '#FEF2F2',
    hoverBorder: '#B91C1C',
    activeBg: '#FEE2E2',
  },
  ghost: {
    background: 'transparent',
    color: '#475569',
    borderStyle: 'solid',
    borderColor: 'transparent',
    hoverBg: '#F1F5F9',
    hoverBorder: 'transparent',
    activeBg: '#E2E8F0',
  },
}

const SIZES = {
  sm: { padding: '6px 14px', fontSize: '13px', iconSize: 15, gap: '6px' },
  md: { padding: '9px 20px', fontSize: '14px', iconSize: 18, gap: '8px' },
  lg: { padding: '12px 28px', fontSize: '16px', iconSize: 20, gap: '10px' },
}

function Button({
  children,
  variant = 'filled-blue',
  size = 'md',
  iconLeft: IconLeft = null,
  iconRight: IconRight = null,
  disabled = false,
  fullWidth = false,
  onClick,
  style: customStyle = {},
  ...rest
}) {
  const [hovered, setHovered] = useState(false)
  const [pressed, setPressed] = useState(false)

  const v = VARIANTS[variant] || VARIANTS['filled-blue']
  const s = SIZES[size] || SIZES.md

  const currentBg =
    disabled ? '#E2E8F0'
    : pressed ? v.activeBg
    : hovered ? v.hoverBg
    : v.background

  const currentBorderColor =
    disabled ? '#CBD5E1'
    : hovered ? v.hoverBorder
    : v.borderColor

  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: s.gap,
    padding: s.padding,
    fontSize: s.fontSize,
    fontWeight: 600,
    fontFamily: "'DM Sans', sans-serif",
    lineHeight: 1.4,
    borderRadius: '10px',
    borderWidth: '1px',
    borderStyle: v.borderStyle,
    borderColor: currentBorderColor,
    background: currentBg,
    color: disabled ? '#94A3B8' : v.color,
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.18s ease',
    width: fullWidth ? '100%' : 'auto',
    outline: 'none',
    userSelect: 'none',
    letterSpacing: '0.01em',
    opacity: disabled ? 0.6 : 1,
    transform: pressed && !disabled ? 'scale(0.97)' : 'scale(1)',
    ...customStyle,
  }

  return (
    <button
      style={baseStyle}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false)
        setPressed(false)
      }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      {...rest}
    >
      {IconLeft && <IconLeft size={s.iconSize} strokeWidth={2} />}
      {children}
      {IconRight && <IconRight size={s.iconSize} strokeWidth={2} />}
    </button>
  )
}

/* ─── Demo Showcase ─── */

const SECTION_STYLE = { marginBottom: '40px' }

const SECTION_TITLE = {
  fontFamily: "'DM Sans', sans-serif",
  fontSize: '12px',
  fontWeight: 700,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: '#94A3B8',
  marginBottom: '16px',
}

const ROW = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '12px',
  alignItems: 'center',
}

export default function ButtonShowcase() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#F8FAFC',
        padding: '48px',
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <link
        href='https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap'
        rel='stylesheet'
      />

      <div style={{ maxWidth: '860px', margin: '0 auto' }}>
        <h1
          style={{
            fontSize: '28px',
            fontWeight: 700,
            color: '#0F172A',
            marginBottom: '4px',
          }}
        >
          Button
        </h1>
        <p style={{ fontSize: '15px', color: '#64748B', marginBottom: '48px' }}>
          Generic button component with variants, sizes, and icon support.
          <br />
          <span style={{ fontSize: '13px', color: '#94A3B8' }}>
            Demo uses Lucide icons — works with Tabler Icons or any icon component in your project.
          </span>
        </p>

        {/* Filled */}
        <div style={SECTION_STYLE}>
          <div style={SECTION_TITLE}>Filled</div>
          <div style={ROW}>
            <Button variant='filled-blue' iconLeft={Send}>
              Send Message
            </Button>
            <Button variant='filled-red' iconLeft={Trash2}>
              Delete
            </Button>
            <Button variant='filled-blue' iconRight={ArrowRight}>
              Continue
            </Button>
            <Button variant='filled-red'>Remove Item</Button>
          </div>
        </div>

        {/* Outline */}
        <div style={SECTION_STYLE}>
          <div style={SECTION_TITLE}>Outline</div>
          <div style={ROW}>
            <Button variant='outline-blue' iconLeft={Pencil}>
              Edit Profile
            </Button>
            <Button variant='outline-red' iconLeft={X}>
              Cancel
            </Button>
            <Button variant='outline-blue' iconRight={Download}>
              Download
            </Button>
            <Button variant='outline-blue'>Learn More</Button>
          </div>
        </div>

        {/* Dashed */}
        <div style={SECTION_STYLE}>
          <div style={SECTION_TITLE}>Dashed</div>
          <div style={ROW}>
            <Button variant='dashed-blue' iconLeft={Plus}>
              Add Item
            </Button>
            <Button variant='dashed-red' iconLeft={Heart}>
              Wishlist
            </Button>
            <Button variant='dashed-blue' iconRight={Star}>
              Favorite
            </Button>
          </div>
        </div>

        {/* Ghost */}
        <div style={SECTION_STYLE}>
          <div style={SECTION_TITLE}>Ghost</div>
          <div style={ROW}>
            <Button variant='ghost' iconLeft={Settings}>
              Settings
            </Button>
            <Button variant='ghost' iconLeft={Search}>
              Search
            </Button>
            <Button variant='ghost' iconRight={Bell}>
              Notifications
            </Button>
          </div>
        </div>

        {/* Sizes */}
        <div style={SECTION_STYLE}>
          <div style={SECTION_TITLE}>Sizes</div>
          <div style={ROW}>
            <Button variant='filled-blue' size='sm' iconLeft={Check}>
              Small
            </Button>
            <Button variant='filled-blue' size='md' iconLeft={Check}>
              Medium
            </Button>
            <Button variant='filled-blue' size='lg' iconLeft={Check}>
              Large
            </Button>
          </div>
        </div>

        {/* Icon Placement */}
        <div style={SECTION_STYLE}>
          <div style={SECTION_TITLE}>Icon Placement</div>
          <div style={ROW}>
            <Button variant='outline-blue' iconLeft={Home}>
              Icon Left
            </Button>
            <Button variant='outline-blue' iconRight={ArrowRight}>
              Icon Right
            </Button>
            <Button variant='outline-blue' iconLeft={Home} iconRight={ArrowRight}>
              Both Sides
            </Button>
            <Button variant='outline-blue'>No Icon</Button>
          </div>
        </div>

        {/* Disabled */}
        <div style={SECTION_STYLE}>
          <div style={SECTION_TITLE}>Disabled</div>
          <div style={ROW}>
            <Button variant='filled-blue' disabled iconLeft={Send}>
              Disabled Filled
            </Button>
            <Button variant='outline-blue' disabled iconLeft={Pencil}>
              Disabled Outline
            </Button>
            <Button variant='dashed-blue' disabled iconLeft={Plus}>
              Disabled Dashed
            </Button>
          </div>
        </div>

        {/* Full Width */}
        <div style={SECTION_STYLE}>
          <div style={SECTION_TITLE}>Full Width</div>
          <Button variant='filled-blue' fullWidth iconRight={ArrowRight}>
            Full Width Button
          </Button>
        </div>

        {/* Usage Code */}
        <div
          style={{
            background: '#0F172A',
            borderRadius: '12px',
            padding: '28px',
            marginTop: '16px',
          }}
        >
          <div style={{ ...SECTION_TITLE, color: '#64748B', marginBottom: '12px' }}>Usage with Tabler Icons</div>
          <pre
            style={{
              fontFamily: "'SF Mono', 'Fira Code', monospace",
              fontSize: '13px',
              color: '#E2E8F0',
              lineHeight: 1.7,
              margin: 0,
              whiteSpace: 'pre-wrap',
            }}
          >
            {`import { IconSend, IconTrash } from "@tabler/icons-react";

<Button variant="filled-blue" iconLeft={IconSend}>
  Send Message
</Button>

<Button variant="outline-red" iconRight={IconTrash} size="lg">
  Delete Item
</Button>

<Button variant="dashed-blue" disabled fullWidth>
  Add New
</Button>`}
          </pre>
        </div>
      </div>
    </div>
  )
}
