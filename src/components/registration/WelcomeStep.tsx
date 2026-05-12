import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface WelcomeStepProps {
  fullName: string;
  phoneNumber: string;
  email: string;
  username: string;
  password: string;
  confirmPassword: string;
  onFullNameChange: (value: string) => void;
  onPhoneNumberChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onUsernameChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onConfirmPasswordChange: (value: string) => void;
}

const WelcomeStep = ({
  fullName,
  phoneNumber,
  email,
  username,
  password,
  confirmPassword,
  onFullNameChange,
  onPhoneNumberChange,
  onEmailChange,
  onUsernameChange,
  onPasswordChange,
  onConfirmPasswordChange,
}: WelcomeStepProps) => {
  const passwordsMatch = password === confirmPassword || confirmPassword === "";
  const passwordValid = password.length >= 6 || password === "";
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email === "";

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-h2 text-foreground mb-1">Create your account</h2>
        <p className="text-sm text-muted-foreground">
          Set up your login credentials and profile.
        </p>
      </div>

      <div className="space-y-4">
        {/* Full Name */}
        <div className="space-y-1.5">
          <Label htmlFor="fullName" className="text-sm">
            Full name
          </Label>
          <Input
            id="fullName"
            type="text"
            placeholder="Enter your full name"
            value={fullName}
            onChange={(e) => onFullNameChange(e.target.value)}
            className="h-10 rounded-lg"
          />
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <Label htmlFor="email" className="text-sm">
            Email
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            className={`h-10 rounded-lg ${!emailValid ? "border-destructive" : ""}`}
          />
          {!emailValid && (
            <p className="text-xs text-destructive">Please enter a valid email</p>
          )}
        </div>

        {/* Username */}
        <div className="space-y-1.5">
          <Label htmlFor="username" className="text-sm">
            Username
          </Label>
          <Input
            id="username"
            type="text"
            placeholder="Choose a username"
            value={username}
            onChange={(e) => onUsernameChange(e.target.value)}
            className="h-10 rounded-lg"
          />
        </div>

        {/* Passwords */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="password" className="text-sm">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="Min 6 characters"
              value={password}
              onChange={(e) => onPasswordChange(e.target.value)}
              className={`h-10 rounded-lg ${!passwordValid ? "border-destructive" : ""}`}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="confirmPassword" className="text-sm">
              Confirm
            </Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="Repeat password"
              value={confirmPassword}
              onChange={(e) => onConfirmPasswordChange(e.target.value)}
              className={`h-10 rounded-lg ${!passwordsMatch ? "border-destructive" : ""}`}
            />
          </div>
        </div>
        {!passwordValid && (
          <p className="text-xs text-destructive">
            Password must be at least 6 characters
          </p>
        )}
        {!passwordsMatch && (
          <p className="text-xs text-destructive">Passwords do not match</p>
        )}

        {/* Phone */}
        <div className="space-y-1.5">
          <Label htmlFor="phoneNumber" className="text-sm">
            Phone number
          </Label>
          <Input
            id="phoneNumber"
            type="tel"
            placeholder="+263 7X XXX XXXX"
            value={phoneNumber}
            onChange={(e) => onPhoneNumberChange(e.target.value)}
            className="h-10 rounded-lg"
          />
          <p className="text-xs text-muted-foreground">Used for SMS weather alerts</p>
        </div>
      </div>
    </div>
  );
};

export default WelcomeStep;
