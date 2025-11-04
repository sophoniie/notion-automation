/**
 * Environment variable validation utilities
 */

export interface EnvVarSpec {
  name: string;
  required?: boolean;
  type?: 'string' | 'number' | 'boolean' | 'array';
  default?: any;
  validator?: (value: any) => boolean;
}

export class ConfigValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ConfigValidationError';
  }
}

export function validateEnv(spec: EnvVarSpec): any {
  const value = process.env[spec.name];

  // Handle missing values
  if (value === undefined || value === '') {
    if (spec.required && spec.default === undefined) {
      throw new ConfigValidationError(`Required environment variable ${spec.name} is missing`);
    }
    return spec.default;
  }

  // Type conversion
  let convertedValue: any = value;

  switch (spec.type) {
    case 'number':
      convertedValue = Number(value);
      if (isNaN(convertedValue)) {
        throw new ConfigValidationError(`Environment variable ${spec.name} must be a valid number`);
      }
      break;

    case 'boolean':
      convertedValue = value.toLowerCase() === 'true' || value === '1';
      break;

    case 'array':
      convertedValue = value.split(',').map(item => item.trim());
      break;

    case 'string':
    default:
      convertedValue = value;
      break;
  }

  // Custom validation
  if (spec.validator && !spec.validator(convertedValue)) {
    throw new ConfigValidationError(`Environment variable ${spec.name} failed custom validation`);
  }

  return convertedValue;
}

export function validatePort(port: number): boolean {
  return Number.isInteger(port) && port > 0 && port <= 65535;
}

export function validateUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export function validateOrigins(origins: string[]): boolean {
  return origins.every(origin => {
    return origin === '*' || origin === 'localhost' || validateUrl(origin);
  });
}