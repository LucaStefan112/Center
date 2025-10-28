import { User } from "@/services/user";

// Function to convert RGB to HEX format
function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (num: number) => num.toString(16).padStart(2, "0");

  return `#${toHex(r % 256)}${toHex(g % 256)}${toHex(b % 256)}`;
}

// Function to generate pastel colors with even more color diversity
function generatePalePastelColor(id: string): {
  backgroundColorHex: string;
  colorHex: string;
} {
  // Use the user ID to generate a deterministic seed for color generation
  let hash = 0;

  for (let i = 0; i < id.length; i++) {
    hash = (hash << 5) - hash + id.charCodeAt(i);
  }

  // Generate pastel RGB values with even more diversity, but still light and soft
  // Expand RGB values to range between 190 and 240 to allow for more color diversity
  const r = 190 + (hash % 50); // Value between 190 and 240
  const g = 190 + ((hash >> 8) % 50); // Value between 190 and 240
  const b = 190 + ((hash >> 16) % 50); // Value between 190 and 240

  // Convert the RGB to HEX for the background
  const backgroundColorHex = rgbToHex(r, g, b);

  // Calculate the luminance to determine text color
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

  // Adjust the text color based on luminance for better contrast
  let colorHex = "#000000"; // Default text color is black

  if (luminance < 0.5) {
    // Dark background: use light text (white)
    colorHex = "#FFFFFF";
  } else {
    // Light background: use dark text (black)
    colorHex = "#000000";
  }

  return { backgroundColorHex, colorHex };
}

export default function getUserStyle(user: User): {
  backgroundColor: string;
  color: string;
  initials: string;
} {
  // Get initials (first letter of first and last names, or just first name)
  const nameParts = user.name.split(" ");
  const initials =
    nameParts.length === 1
      ? nameParts[0].charAt(0).toUpperCase()
      : nameParts[0].charAt(0).toUpperCase() +
        nameParts[1].charAt(0).toUpperCase();

  // Generate pale pastel background and text color based on the user's ID
  const { backgroundColorHex, colorHex } = generatePalePastelColor(user.id);

  return {
    backgroundColor: backgroundColorHex,
    color: colorHex, // Dynamically adjusted text color
    initials,
  };
}
