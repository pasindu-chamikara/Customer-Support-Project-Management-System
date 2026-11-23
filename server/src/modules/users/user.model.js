import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
    firstName: {
      type: String,
      required: [true, 'First name is required'],
      trim: true,
    },
    lastName: {
      type: String,
      trim: true,
      default: '',
    },
    companyName: {
      type: String,
      trim: true,
      default: '',
    },
    userType: {
      type: String,
      enum: ['INTERNAL', 'CUSTOMER'],
      default: 'INTERNAL',
      index: true,
    },
    globalRole: {
      type: String,
      enum: [
        'SUPER_ADMIN',
        'ADMIN',
        'PROJECT_MANAGER',
        'TEAM_LEAD',
        'DEVELOPER',
        'DESIGNER',
        'QA_ENGINEER',
        'SUPPORT_AGENT',
        'BUSINESS_ANALYST',
        'FINANCE_BILLING',
        'AUDITOR',
        'CUSTOMER_OWNER',
        'CUSTOMER_ADMIN',
        'CUSTOMER_MEMBER',
        'CUSTOMER_APPROVER',
        'CUSTOMER_VIEWER',
      ],
      default: 'DEVELOPER',
    },
    department: {
      type: String,
      trim: true,
      default: 'Engineering',
    },
    status: {
      type: String,
      enum: ['ACTIVE', 'PENDING', 'INVITED', 'SUSPENDED'],
      default: 'ACTIVE',
      index: true,
    },
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    approvedAt: {
      type: Date,
      default: null,
    },
    organisationId: {
      type: String,
      default: 'org_pixzora_host',
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

export const User = mongoose.models.User || mongoose.model('User', userSchema);
