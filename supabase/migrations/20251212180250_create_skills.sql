/*
  # Create Skills System

  1. New Tables
    - `skills`
      - `id` (uuid, primary key)
      - `name` (text, unique)
      - `category` (text: technical/soft/business/design)
      - `created_at` (timestamptz)
  
  2. Security
    - Enable RLS on `skills` table
    - Add policy for all authenticated users to read skills
    - Add policy for educators to create/update skills
*/

CREATE TABLE IF NOT EXISTS skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  category text NOT NULL DEFAULT 'technical',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE skills ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read skills"
  ON skills FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Educators can insert skills"
  ON skills FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.roles::jsonb ? 'educator'
    )
  );