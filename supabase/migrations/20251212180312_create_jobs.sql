/*
  # Create Jobs System

  1. New Tables
    - `companies`
      - `id` (uuid, primary key)
      - `name` (text)
      - `logo` (text, emoji/url)
      - `industry` (text)
      - `location` (text)
      - `size` (text)
      - `description` (text)
      - `created_at` (timestamptz)
    
    - `jobs`
      - `id` (uuid, primary key)
      - `company_id` (uuid, references companies)
      - `company_name` (text)
      - `company_logo` (text)
      - `title` (text)
      - `description` (text)
      - `responsibilities` (jsonb, array of strings)
      - `required_skills` (jsonb, array of skill names)
      - `job_type` (text: full-time/part-time/contract/freelance)
      - `experience_level` (text: entry/mid/senior)
      - `salary_min` (integer)
      - `salary_max` (integer)
      - `location` (text)
      - `remote` (boolean)
      - `applicant_count` (integer)
      - `posted_date` (timestamptz)
      - `deadline` (timestamptz, nullable)
      - `status` (text: active/closed)
      - `created_at` (timestamptz)
  
  2. Security
    - Enable RLS on both tables
    - All users can read active jobs
    - Employers can manage their company's jobs
*/

CREATE TABLE IF NOT EXISTS companies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  logo text DEFAULT '🏢',
  industry text NOT NULL,
  location text NOT NULL,
  size text DEFAULT 'Unknown',
  description text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid REFERENCES companies(id) ON DELETE CASCADE NOT NULL,
  company_name text NOT NULL,
  company_logo text DEFAULT '🏢',
  title text NOT NULL,
  description text NOT NULL,
  responsibilities jsonb DEFAULT '[]'::jsonb,
  required_skills jsonb DEFAULT '[]'::jsonb,
  job_type text NOT NULL DEFAULT 'full-time',
  experience_level text NOT NULL DEFAULT 'mid',
  salary_min integer NOT NULL DEFAULT 0,
  salary_max integer NOT NULL DEFAULT 0,
  location text NOT NULL,
  remote boolean DEFAULT false,
  applicant_count integer DEFAULT 0,
  posted_date timestamptz DEFAULT now(),
  deadline timestamptz,
  status text NOT NULL DEFAULT 'active',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read companies"
  ON companies FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Anyone can read active jobs"
  ON jobs FOR SELECT
  TO authenticated
  USING (status = 'active');

CREATE POLICY "Employers can insert jobs"
  ON jobs FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.roles::jsonb ? 'employer'
    )
  );