/*
  # Create Courses System

  1. New Tables
    - `courses`
      - `id` (uuid, primary key)
      - `title` (text)
      - `description` (text)
      - `instructor_id` (uuid, references profiles)
      - `instructor_name` (text)
      - `category` (text)
      - `difficulty` (text: beginner/intermediate/advanced)
      - `duration` (text, e.g., "8 weeks")
      - `price` (integer, in cents, 0 for free)
      - `image` (text, url)
      - `language` (text, en/ar/both)
      - `modules` (jsonb, array of module objects)
      - `learning_outcomes` (jsonb, array of strings)
      - `requirements` (text)
      - `skills` (jsonb, array of skill names)
      - `student_count` (integer)
      - `rating` (numeric)
      - `review_count` (integer)
      - `status` (text: published/draft/archived)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
  
  2. Security
    - Enable RLS on `courses` table
    - Add policy for all users to read published courses
    - Add policy for educators to manage their own courses
*/

CREATE TABLE IF NOT EXISTS courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  instructor_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  instructor_name text NOT NULL,
  category text NOT NULL,
  difficulty text NOT NULL DEFAULT 'beginner',
  duration text NOT NULL DEFAULT '4 weeks',
  price integer NOT NULL DEFAULT 0,
  image text DEFAULT '',
  language text NOT NULL DEFAULT 'en',
  modules jsonb DEFAULT '[]'::jsonb,
  learning_outcomes jsonb DEFAULT '[]'::jsonb,
  requirements text DEFAULT '',
  skills jsonb DEFAULT '[]'::jsonb,
  student_count integer DEFAULT 0,
  rating numeric(3,2) DEFAULT 0,
  review_count integer DEFAULT 0,
  status text NOT NULL DEFAULT 'draft',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read published courses"
  ON courses FOR SELECT
  TO authenticated
  USING (status = 'published');

CREATE POLICY "Educators can read own courses"
  ON courses FOR SELECT
  TO authenticated
  USING (instructor_id = auth.uid());

CREATE POLICY "Educators can insert courses"
  ON courses FOR INSERT
  TO authenticated
  WITH CHECK (
    instructor_id = auth.uid() AND
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.roles::jsonb ? 'educator'
    )
  );

CREATE POLICY "Educators can update own courses"
  ON courses FOR UPDATE
  TO authenticated
  USING (instructor_id = auth.uid())
  WITH CHECK (instructor_id = auth.uid());

CREATE POLICY "Educators can delete own courses"
  ON courses FOR DELETE
  TO authenticated
  USING (instructor_id = auth.uid());