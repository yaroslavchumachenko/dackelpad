create view student_balances with (security_invoker = true) as
select
    pr.id,
    pr.full_name,
    coalesce(pay.paid_total, 0) as paid_total,
    coalesce(ch.charged_total, 0) as charged_total,
    coalesce(pay.paid_total, 0) - coalesce(ch.charged_total, 0) as balance
from profiles pr
         left join ( select student_id, sum(amount) as paid_total
                     from payments
                     group by student_id ) pay
                   on pay.student_id = pr.id
         left join (
    select lp.student_id, sum(lp.price) as charged_total
    from lesson_participants lp
             join lessons l on l.id = lp.lesson_id
    where lp.outcome in ('done', 'no_show')
      and l.status <> 'cancelled'
    group by lp.student_id
) ch on ch.student_id = pr.id
where pr.role = 'student';