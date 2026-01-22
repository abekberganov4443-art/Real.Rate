'use client'

import React from "react"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { RatingStars } from '@/components/rating-stars'
import { useLanguage } from '@/lib/i18n/language-context'

interface ReviewFormProps {
  onSubmit: (rating: number, comment: string) => void
}

export function ReviewForm({ onSubmit }: ReviewFormProps) {
  const { t } = useLanguage()
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (rating === 0) return

    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))
    onSubmit(rating, comment)
    setRating(0)
    setComment('')
    setIsSubmitting(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label className="text-sm font-medium">{t('yourRating')}</Label>
        <div className="flex items-center gap-2">
          <RatingStars
            rating={rating}
            size="lg"
            interactive
            onRatingChange={setRating}
          />
          {rating > 0 && (
            <span className="text-sm text-muted-foreground">({rating}/5)</span>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="review-comment">{t('yourReview')}</Label>
        <Textarea
          id="review-comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder={t('reviewPlaceholder')}
          rows={4}
          className="resize-none"
        />
      </div>

      <Button
        type="submit"
        disabled={rating === 0 || isSubmitting}
        className="w-full"
      >
        {isSubmitting ? t('loading') : t('submitReview')}
      </Button>
    </form>
  )
}
